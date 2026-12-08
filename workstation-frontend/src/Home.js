import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { useNavigate } from 'react-router-dom';

import CenterComponent from './CenterComponent';
import ExistingWorkstationBox from './ExistingWorkstationBox';
import Logo from './Logo';
import NewWorkstationBox from './NewWorkstationBox';
import { createWorkstation, listWorkstations } from './store';


function Home() {
    const navigate = useNavigate();
    const workstations = listWorkstations();

    const handleCreate = () => {
        const workstation = createWorkstation();
        navigate(`/workstation/${workstation.id}`);
    };

    return (
        <CenterComponent>
            <Grid item>
                <Logo />
                <Typography variant='h1'>Work Station</Typography>
                <Typography variant='subtitle1' color='text.secondary'>
                    Notes, checklists and images on your own desk. Saved in this browser.
                </Typography>
            </Grid>
            <Grid item sx={{ maxWidth: 900, alignSelf: 'center' }}>
                <Grid container spacing={2} justifyContent='center'>
                    {workstations.map((workstation) => (
                        <Grid item key={workstation.id}>
                            <ExistingWorkstationBox workstation={workstation} />
                        </Grid>
                    ))}
                    <Grid item>
                        <NewWorkstationBox onClick={handleCreate} />
                    </Grid>
                </Grid>
            </Grid>
        </CenterComponent>
    );
}

export default Home;
