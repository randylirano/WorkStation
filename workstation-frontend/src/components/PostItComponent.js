import InputBase from '@mui/material/InputBase';

import ComponentWrapper from './ComponentWrapper';


function PostItComponent({ component, onChange, onClose, onFocus }) {
    const setText = (text) => onChange({ data: { ...component.data, text } });

    return (
        <ComponentWrapper
            {...component}
            onChange={onChange}
            onClose={onClose}
            onFocus={onFocus}
        >
            <InputBase
                multiline
                fullWidth
                placeholder='Write something…'
                value={component.data.text}
                onChange={(e) => setText(e.target.value)}
                inputProps={{ 'aria-label': 'post-it text' }}
                sx={{ color: 'inherit', alignItems: 'flex-start' }}
            />
        </ComponentWrapper>
    );
}

export default PostItComponent;
