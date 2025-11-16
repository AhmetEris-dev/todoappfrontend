import React from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Box, Tooltip
} from '@mui/material';
import { Brightness4, Brightness7, Menu as MenuIcon } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store';
import { toggleTheme, selectThemeMode } from '../../../store/features/ui/uiSlice';
import { logout, selectUser } from '../../../store/features/auth/authSlice';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

type Props = { onMenuClick?: () => void };

const Navbar: React.FC<Props> = ({ onMenuClick }) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const mode = useSelector(selectThemeMode);
  const user = useSelector(selectUser);

  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <AppBar position="fixed" color="primary" elevation={1} sx={{ px: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
        {/* Sol: Menü butonu (md altı), Logo + Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {!isMdUp && (
            <IconButton color="inherit" edge="start" onClick={onMenuClick} sx={{ mr: 1 }}>
              <MenuIcon />
            </IconButton>
          )}
          <span style={{ fontSize: 20 }}>📝</span>
          <Typography variant="h6" fontWeight={700}>TodoApp</Typography>
        </Box>

        {/* Sağ: Tema + Kullanıcı + Çıkış */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Tooltip title={mode === 'dark' ? 'Aydınlık moda geç' : 'Karanlık moda geç'}>
            <IconButton color="inherit" onClick={() => dispatch(toggleTheme())}>
              {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
          </Tooltip>

          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            {user?.email}
          </Typography>

          <Button color="inherit" onClick={handleLogout}>
            Çıkış
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
