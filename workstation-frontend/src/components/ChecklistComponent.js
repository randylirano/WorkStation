import { useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import Checkbox from '@mui/material/Checkbox';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Stack from '@mui/material/Stack';

import { v4 as uuidv4 } from 'uuid';

import ComponentWrapper from './ComponentWrapper';


function ChecklistComponent({ component, onChange, onClose, onFocus }) {
    const [draft, setDraft] = useState('');
    const items = component.data.items;

    const setItems = (newItems) => onChange({ data: { ...component.data, items: newItems } });

    const updateItem = (id, changes) =>
        setItems(items.map((item) => (item.id === id ? { ...item, ...changes } : item)));

    const addItem = () => {
        const text = draft.trim();
        if (!text) return;
        setItems([...items, { id: uuidv4(), text, done: false }]);
        setDraft('');
    };

    return (
        <ComponentWrapper
            {...component}
            color='#B3E5FC'
            onChange={onChange}
            onClose={onClose}
            onFocus={onFocus}
        >
            <Stack spacing={0.5}>
                {items.map((item) => (
                    <Stack key={item.id} direction='row' alignItems='center'>
                        <Checkbox
                            size='small'
                            checked={item.done}
                            onChange={(e) => updateItem(item.id, { done: e.target.checked })}
                            inputProps={{ 'aria-label': `done: ${item.text}` }}
                            sx={{ color: 'inherit', p: 0.5 }}
                        />
                        <InputBase
                            fullWidth
                            value={item.text}
                            onChange={(e) => updateItem(item.id, { text: e.target.value })}
                            inputProps={{ 'aria-label': 'item text' }}
                            sx={{
                                color: 'inherit',
                                textDecoration: item.done ? 'line-through' : 'none',
                                opacity: item.done ? 0.6 : 1,
                            }}
                        />
                        <IconButton
                            size='small'
                            aria-label={`delete ${item.text}`}
                            onClick={() => setItems(items.filter((i) => i.id !== item.id))}
                            sx={{ color: 'inherit' }}
                        >
                            <DeleteIcon fontSize='small' />
                        </IconButton>
                    </Stack>
                ))}
                <Stack direction='row' alignItems='center'>
                    <InputBase
                        fullWidth
                        placeholder='New item'
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') addItem();
                        }}
                        inputProps={{ 'aria-label': 'new item' }}
                        sx={{ color: 'inherit', pl: 1 }}
                    />
                    <IconButton
                        size='small'
                        aria-label='add item'
                        onClick={addItem}
                        sx={{ color: 'inherit' }}
                    >
                        <AddIcon fontSize='small' />
                    </IconButton>
                </Stack>
            </Stack>
        </ComponentWrapper>
    );
}

export default ChecklistComponent;
