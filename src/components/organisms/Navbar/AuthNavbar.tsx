import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, Tooltip } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../../store';
import { toggleTheme, selectThemeMode } from '../../../store/features/ui/uiSlice';

const AuthNavbar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const mode = useSelector(selectThemeMode);

  return (
    <AppBar position="static" color="primary" elevation={1} sx={{ px: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span style={{ fontSize: 20 }}>📝</span>
          <Typography variant="h6" fontWeight={700}>
            TodoApp
          </Typography>
        </Box>

        <Tooltip title={mode === 'dark' ? 'Aydınlık moda geç' : 'Karanlık moda geç'}>
          <IconButton color="inherit" onClick={() => dispatch(toggleTheme())}>
            {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
};

export default AuthNavbar;
