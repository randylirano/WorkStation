import { useState } from 'react';

import Button from '@mui/material/Button';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';


function SettingMenu({ mode, onModeChange }) {
    const [showToggle, setShowToggle] = useState(false);

    const handleTheme = (event, newMode) => {
        // ToggleButtonGroup sends null when the selected button is clicked again.
        if (newMode) {
            onModeChange(newMode);
        }
    };

    return (
        <Stack alignItems='stretch'>
            <Button
                variant='text'
                onClick={() => setShowToggle(!showToggle)}
            >
                Theme
            </Button>
            { showToggle && (
                <ToggleButtonGroup
                    value={mode}
                    exclusive
                    onChange={handleTheme}
                    aria-label='theme'
                >
                    <ToggleButton value='light' aria-label='light theme'>
                        <LightModeIcon />
                    </ToggleButton>
                    <ToggleButton value='dark' aria-label='dark theme'>
                        <DarkModeIcon />
                    </ToggleButton>
                </ToggleButtonGroup>
            )}
        </Stack>
    );
}

export default SettingMenu;
