import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';

import { Link } from 'react-router-dom';


function ExistingWorkstationBox({ workstation }) {
    const count = workstation.components.length;
    const background = workstation.background.replace(/["\\\n]/g, '');

    return (
        <Card
            sx={{
                width: 180,
                height: 140,
                backgroundColor: 'primary.main',
                '&:hover': {
                    backgroundColor: 'secondary.main',
                },
            }}
        >
            <CardActionArea
                component={Link}
                to={`/workstation/${workstation.id}`}
                sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                }}
            >
                <Box
                    sx={{
                        flexGrow: 1,
                        backgroundImage: background ? `url("${background}")` : 'none',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                <Box sx={{ p: 1, color: 'primary.contrastText', textAlign: 'left' }}>
                    <Typography variant='subtitle1' noWrap>
                        {workstation.name || 'Untitled'}
                    </Typography>
                    <Typography variant='caption'>
                        {count} {count === 1 ? 'item' : 'items'}
                        {' · '}
                        {new Date(workstation.updatedAt).toLocaleDateString()}
                    </Typography>
                </Box>
            </CardActionArea>
        </Card>
    );
}

export default ExistingWorkstationBox;
