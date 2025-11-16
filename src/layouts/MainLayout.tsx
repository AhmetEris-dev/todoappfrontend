import React from 'react';
import { Box, Toolbar, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/organisms/Navbar/Navbar';
import Sidebar from '../components/organisms/Sidebar/Sidebar';

const drawerWidth = 220;

const MainLayout: React.FC = () => {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sabit AppBar */}
      <Navbar onMenuClick={() => setMobileOpen(true)} />

      {/* Sol navigasyon alanı (içine Drawer yerleşecek) */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
        aria-label="sidebar"
      >
        {isMdUp ? (
          <Sidebar variant="permanent" open width={drawerWidth} />
        ) : (
          <Sidebar
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            width={drawerWidth}
          />
        )}
      </Box>

      {/* İçerik alanı – artık marginLeft KULLANMIYORUZ */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: 'background.default',
          p: 2,
          minWidth: 0, // overflow kalksın
        }}
      >
        {/* AppBar yüksekliği kadar boşluk */}
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
