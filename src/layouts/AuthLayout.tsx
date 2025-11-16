import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Box, Button, Fade, Zoom } from '@mui/material';

const bgUrl = `${process.env.PUBLIC_URL}/auth-bg.jpg`;

const AuthLayout: React.FC = () => {
  const { pathname } = useLocation();
  const isLogin = pathname.includes('/login');
  const [bgPos, setBgPos] = useState(0);

  // 🎞️ Arka planı yavaşça kaydır
  useEffect(() => {
    const interval = setInterval(() => setBgPos((p) => (p + 0.1) % 100), 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundImage: `linear-gradient(rgba(10,10,25,0.65), rgba(10,10,25,0.65)), url(${bgUrl})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: `center ${bgPos}%`,
        transition: 'background-position 0.3s linear',
      }}
    >
      {/* 🌫️ Üst navbar */}
      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(0,0,0,0.25)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          {/* 🌀 Gradient animasyonlu logo */}
          <Typography
            variant="h6"
            fontWeight={800}
            sx={{
              background: 'linear-gradient(90deg,#00c6ff,#0072ff,#00c6ff)',
              backgroundSize: '200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientMove 6s linear infinite',
              '@keyframes gradientMove': {
                '0%': { backgroundPosition: '0% 50%' },
                '50%': { backgroundPosition: '100% 50%' },
                '100%': { backgroundPosition: '0% 50%' },
              },
            }}
          >
            📝 TodoApp
          </Typography>

          <Box>
            {isLogin ? (
              <Button component={Link} to="/register" variant="outlined" sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.6)' }}>
                Kayıt Ol
              </Button>
            ) : (
              <Button component={Link} to="/login" variant="outlined" sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.6)' }}>
                Giriş Yap
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* 💫 İçerik */}
      <Box sx={{ flexGrow: 1, display: 'grid', placeItems: 'center', p: 2 }}>
        <Fade in timeout={600}>
          <Zoom in timeout={600}>
            <Box sx={{ width: '100%', maxWidth: 720 }}>
              <Outlet />
            </Box>
          </Zoom>
        </Fade>
      </Box>

      {/* 🌙 Footer */}
      <Box
        component="footer"
        sx={{
          textAlign: 'center',
          py: 1.5,
          fontSize: 13,
          color: 'rgba(255,255,255,0.75)',
          background: 'rgba(0,0,0,0.25)',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(6px)',
        }}
      >
        © {new Date().getFullYear()} <b>TodoApp</b> — Tüm hakları saklıdır.
      </Box>
    </Box>
  );
};

export default AuthLayout;
