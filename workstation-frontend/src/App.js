import { useEffect, useMemo, useState } from 'react';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';

import {
    HashRouter,
    Route,
    Routes
} from 'react-router-dom';

import Home from './Home';
import Logo from './Logo';
import SettingMenu from './SettingMenu';
import Workstation from './Workstation';


const THEME_KEY = 'workstation-demo:theme';


function App() {
    const [mode, setMode] = useState(
        () => (window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light')
    );

    useEffect(() => {
        window.localStorage.setItem(THEME_KEY, mode);
    }, [mode]);

    const theme = useMemo(() => createTheme({
        palette: {
            mode,
            primary: {
                main: mode === 'dark' ? '#4DB6A3' : '#1E7363',
            },
            secondary: {
                main: mode === 'dark' ? '#E57373' : '#a73032',
            },
        },
    }), [mode]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <HashRouter>
                <Box
                    component='div'
                    position='fixed'
                    margin={2}
                    zIndex={1200}
                >
                    <Logo clickable />
                </Box>
                <Box
                    component='div'
                    position='fixed'
                    right={0}
                    margin={2}
                    zIndex={1200}
                    bgcolor='background.paper'
                    borderRadius={1}
                    boxShadow={2}
                >
                    <SettingMenu mode={mode} onModeChange={setMode} />
                </Box>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/workstation/:id' element={<Workstation />} />
                </Routes>
            </HashRouter>
        </ThemeProvider>
    );
}

export default App;
