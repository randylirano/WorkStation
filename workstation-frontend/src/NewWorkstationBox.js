import AddIcon from '@mui/icons-material/Add';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';


function NewWorkstationBox({ onClick }) {
    return (
        <Card
            variant='outlined'
            sx={{
                width: 180,
                height: 140,
                borderStyle: 'dashed',
                borderWidth: 2,
                backgroundColor: 'action.hover',
                '&:hover': {
                    backgroundColor: 'action.selected',
                },
            }}
        >
            <CardActionArea
                onClick={onClick}
                aria-label='new workstation'
                sx={{
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <AddIcon fontSize='large' color='action' />
            </CardActionArea>
        </Card>
    );
}

export default NewWorkstationBox;
