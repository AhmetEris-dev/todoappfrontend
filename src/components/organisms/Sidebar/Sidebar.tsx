import React from 'react';
import {
  Drawer, List, ListItemButton, ListItemIcon, ListItemText,
  Toolbar, Divider, Box
} from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import { Link, useLocation } from 'react-router-dom';

type Props = {
  variant?: 'permanent' | 'temporary';
  open?: boolean;
  onClose?: () => void;
  width?: number;
};

const Sidebar: React.FC<Props> = ({ variant = 'permanent', open = true, onClose, width = 220 }) => {
  const { pathname } = useLocation();

  const items = [
    { to: '/dashboard', label: 'Dashboard', icon: <DashboardOutlinedIcon /> },
    { to: '/tasks', label: 'Görevlerim', icon: <AssignmentTurnedInOutlinedIcon /> },
    { to: '/profile', label: 'Profil', icon: <PersonOutlineIcon /> },
  ];

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }} // mobile performansı
      PaperProps={{
        sx: {
          width,
          boxSizing: 'border-box',
        },
      }}
    >
      {/* AppBar’ın altında başlasın diye spacer */}
      <Toolbar />
      <Divider />
      <Box sx={{ overflow: 'auto' }}>
        <List>
          {items.map((it) => {
            const selected = pathname.startsWith(it.to);
            return (
              <ListItemButton
                key={it.to}
                component={Link}
                to={it.to}
                selected={selected}
                onClick={onClose}
              >
                <ListItemIcon>{it.icon}</ListItemIcon>
                <ListItemText primary={it.label} />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
