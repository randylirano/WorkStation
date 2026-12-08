import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

import ComponentWrapper from './ComponentWrapper';


function ImageComponent({ component, onChange, onClose, onFocus }) {
    const [draft, setDraft] = useState(component.data.url);
    const [failed, setFailed] = useState(false);
    const url = component.data.url;

    const setUrl = (newUrl) => onChange({ data: { ...component.data, url: newUrl } });

    const submit = (e) => {
        e.preventDefault();
        setFailed(false);
        setUrl(draft.trim());
    };

    return (
        <ComponentWrapper
            {...component}
            color='#FFFFFF'
            onChange={onChange}
            onClose={onClose}
            onFocus={onFocus}
        >
            {url && !failed ? (
                <Box
                    component='img'
                    src={url}
                    alt={component.title}
                    title='Double-click to change the image'
                    onError={() => {
                        setDraft(url);
                        setFailed(true);
                    }}
                    onDoubleClick={() => {
                        setDraft(url);
                        setUrl('');
                    }}
                    sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block',
                    }}
                />
            ) : (
                <Stack component='form' spacing={1} onSubmit={submit}>
                    <TextField
                        size='small'
                        label='Image URL'
                        placeholder='https://…'
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        error={failed}
                        helperText={failed ? "Couldn't load that image." : ''}
                        autoFocus
                    />
                    <Button type='submit' variant='contained' disabled={!draft.trim()}>
                        Show image
                    </Button>
                </Stack>
            )}
        </ComponentWrapper>
    );
}

export default ImageComponent;
