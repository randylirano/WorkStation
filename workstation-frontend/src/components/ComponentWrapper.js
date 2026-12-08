import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CloseIcon from '@mui/icons-material/Close';
import Divider from '@mui/material/Divider';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import MinimizeIcon from '@mui/icons-material/Minimize';

import { Rnd } from 'react-rnd';


const HEADER_HEIGHT = 48;

// A draggable, resizable card. Everything that should survive a reload
// (position, size, title, collapsed) comes in through props and goes back out
// through onChange, so the parent can keep it in state and save it.
function ComponentWrapper({
    x,
    y,
    width,
    height,
    title,
    collapsed,
    z = 0,
    color = '#FFF59B',
    onChange,
    onClose,
    onFocus,
    children,
}) {
    return (
        <Rnd
            position={{ x, y }}
            size={{ width, height: collapsed ? HEADER_HEIGHT : height }}
            minWidth={200}
            minHeight={collapsed ? HEADER_HEIGHT : 120}
            bounds='parent'
            dragHandleClassName='component-drag-handle'
            enableResizing={!collapsed}
            style={{ zIndex: z }}
            onDragStop={(e, d) => {
                if (d.x !== x || d.y !== y) {
                    onChange({ x: d.x, y: d.y });
                }
            }}
            onResizeStop={(e, direction, ref, delta, position) => {
                onChange({
                    width: ref.offsetWidth,
                    height: ref.offsetHeight,
                    ...position,
                });
            }}
        >
            <Card
                elevation={4}
                onPointerDownCapture={onFocus}
                sx={{
                    backgroundColor: color,
                    color: 'rgba(0, 0, 0, 0.87)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <div
                    className='component-drag-handle'
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        height: HEADER_HEIGHT,
                        flexShrink: 0,
                        paddingLeft: 12,
                        cursor: 'move',
                    }}
                >
                    <InputBase
                        value={title}
                        onChange={(e) => onChange({ title: e.target.value })}
                        inputProps={{ 'aria-label': 'title' }}
                        sx={{ flexGrow: 1, fontWeight: 500, fontSize: '1.1rem', color: 'inherit' }}
                    />
                    <IconButton
                        size='small'
                        aria-label={collapsed ? 'expand' : 'collapse'}
                        onClick={() => onChange({ collapsed: !collapsed })}
                        sx={{ color: 'inherit' }}
                    >
                        {collapsed ? <ExpandMoreIcon /> : <MinimizeIcon />}
                    </IconButton>
                    <IconButton
                        size='small'
                        aria-label='close'
                        onClick={onClose}
                        sx={{ color: 'inherit', mr: 0.5 }}
                    >
                        <CloseIcon />
                    </IconButton>
                </div>
                { !collapsed && (
                    <>
                        <Divider />
                        <CardContent sx={{ flexGrow: 1, overflow: 'auto', minHeight: 0 }}>
                            { children }
                        </CardContent>
                    </>
                )}
            </Card>
        </Rnd>
    );
}

export default ComponentWrapper;
