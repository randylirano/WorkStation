import { useEffect, useState } from 'react';

import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import LibraryAddCheckIcon from '@mui/icons-material/LibraryAddCheck';
import NoteIcon from '@mui/icons-material/Note';
import Paper from '@mui/material/Paper';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import WallpaperIcon from '@mui/icons-material/Wallpaper';

import { Link, useNavigate, useParams } from 'react-router-dom';

import ChecklistComponent from './components/ChecklistComponent';
import ImageComponent from './components/ImageComponent';
import PostItComponent from './components/PostItComponent';
import {
    COMPONENT_TYPES,
    deleteWorkstation,
    getWorkstation,
    newComponent,
    saveWorkstation,
} from './store';


const COMPONENT = {
    [COMPONENT_TYPES.POST_IT]: PostItComponent,
    [COMPONENT_TYPES.CHECKLIST]: ChecklistComponent,
    [COMPONENT_TYPES.IMAGE]: ImageComponent,
};


function WorkstationBoard({ id }) {
    const navigate = useNavigate();
    const [workstation, setWorkstation] = useState(() => getWorkstation(id));
    const [backgroundOpen, setBackgroundOpen] = useState(false);
    const [backgroundDraft, setBackgroundDraft] = useState('');

    // Save on every change.
    useEffect(() => {
        if (workstation) {
            saveWorkstation(workstation);
        }
    }, [workstation]);

    if (!workstation) {
        return (
            <Box textAlign='center' pt={20}>
                <Typography variant='h5' gutterBottom>
                    This workstation doesn't exist.
                </Typography>
                <Button component={Link} to='/' variant='contained'>
                    Back to your workstations
                </Button>
            </Box>
        );
    }

    const update = (changes) =>
        setWorkstation((prev) => ({ ...prev, ...changes, updatedAt: Date.now() }));

    const updateComponents = (fn) =>
        setWorkstation((prev) => ({
            ...prev,
            components: fn(prev.components),
            updatedAt: Date.now(),
        }));

    const addComponent = (type) => () =>
        updateComponents((list) => [
            ...list,
            newComponent(type, list.length, Math.max(0, ...list.map((c) => c.z || 0)) + 1),
        ]);

    const changeComponent = (componentId) => (changes) =>
        updateComponents((list) =>
            list.map((c) => (c.id === componentId ? { ...c, ...changes } : c)));

    // Raise a component above the others; z is saved with it.
    const bringToFront = (componentId) => () =>
        setWorkstation((prev) => {
            const top = Math.max(0, ...prev.components.map((c) => c.z || 0));
            const target = prev.components.find((c) => c.id === componentId);
            if (!target || (target.z === top && top > 0)) return prev;
            return {
                ...prev,
                components: prev.components.map((c) =>
                    (c.id === componentId ? { ...c, z: top + 1 } : c)),
            };
        });

    const removeComponent = (componentId) => () =>
        updateComponents((list) => list.filter((c) => c.id !== componentId));

    const openBackground = () => {
        setBackgroundDraft(workstation.background);
        setBackgroundOpen(true);
    };

    const saveBackground = (e) => {
        e.preventDefault();
        update({ background: backgroundDraft.trim() });
        setBackgroundOpen(false);
    };

    const handleDelete = () => {
        if (window.confirm(`Delete "${workstation.name}"? This can't be undone.`)) {
            deleteWorkstation(workstation.id);
            navigate('/');
        }
    };

    return (
        <Box
            sx={{
                position: 'relative',
                minHeight: '100vh',
                overflow: 'hidden',
                backgroundColor: 'background.default',
                backgroundImage: workstation.background
                    ? `url("${workstation.background.replace(/["\\\n]/g, '')}")`
                    : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    position: 'fixed',
                    top: 16,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 1100,
                    px: 1,
                }}
            >
                <TextField
                    variant='standard'
                    value={workstation.name}
                    onChange={(e) => update({ name: e.target.value })}
                    inputProps={{ 'aria-label': 'workstation name', style: { textAlign: 'center' } }}
                    InputProps={{ disableUnderline: true, sx: { fontSize: '1.25rem', py: 1 } }}
                />
            </Paper>
            <Stack
                spacing={1}
                position='fixed'
                margin={2}
                top={75}
                zIndex={1100}
            >
                <Button variant='contained' startIcon={<WallpaperIcon />} onClick={openBackground}>
                    Background
                </Button>
                <Button variant='contained' color='secondary' onClick={handleDelete}>
                    Delete
                </Button>
                <SpeedDial
                    ariaLabel='add component'
                    icon={<SpeedDialIcon />}
                    direction='down'
                >
                    <SpeedDialAction
                        icon={<NoteIcon />}
                        tooltipTitle='Post-It'
                        onClick={addComponent(COMPONENT_TYPES.POST_IT)}
                    />
                    <SpeedDialAction
                        icon={<LibraryAddCheckIcon />}
                        tooltipTitle='Checklist'
                        onClick={addComponent(COMPONENT_TYPES.CHECKLIST)}
                    />
                    <SpeedDialAction
                        icon={<AddPhotoAlternateIcon />}
                        tooltipTitle='Image'
                        onClick={addComponent(COMPONENT_TYPES.IMAGE)}
                    />
                </SpeedDial>
            </Stack>

            <Box sx={{ position: 'absolute', inset: 0 }}>
                {workstation.components.map((component) => {
                    const Component = COMPONENT[component.type];
                    if (!Component) return null;
                    return (
                        <Component
                            key={component.id}
                            component={component}
                            onChange={changeComponent(component.id)}
                            onClose={removeComponent(component.id)}
                            onFocus={bringToFront(component.id)}
                        />
                    );
                })}
            </Box>

            <Dialog open={backgroundOpen} onClose={() => setBackgroundOpen(false)} fullWidth>
                <form onSubmit={saveBackground}>
                    <DialogTitle>Background image</DialogTitle>
                    <DialogContent>
                        <TextField
                            autoFocus
                            fullWidth
                            margin='dense'
                            label='Image URL'
                            placeholder='https://…'
                            helperText='Leave empty to remove the background.'
                            value={backgroundDraft}
                            onChange={(e) => setBackgroundDraft(e.target.value)}
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setBackgroundOpen(false)}>Cancel</Button>
                        <Button type='submit' variant='contained'>Set background</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
}


function Workstation() {
    const { id } = useParams();
    // Keyed by id so moving between workstations reloads state cleanly.
    return <WorkstationBoard key={id} id={id} />;
}

export default Workstation;
