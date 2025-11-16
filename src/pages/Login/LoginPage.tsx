import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Stack,
  Button,
  InputAdornment,
  IconButton,
  CircularProgress,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';

import type { AppDispatch } from '../../store';
import { loginUser, selectAuthLoading } from '../../store/features/auth/authSlice';
import type { LoginRequest } from '../../models/auth/LoginRequest';

const LoginPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const loading = useSelector(selectAuthLoading);

  const [showPwd, setShowPwd] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginRequest>({
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginRequest) => {
    const res = await dispatch(loginUser(data));
    if (res.meta.requestStatus === 'fulfilled') {
      await Swal.fire({
        icon: 'success',
        title: 'Hoş geldin 💫',
        text: 'Görevlerine kaldığın yerden devam edebilirsin!',
        confirmButtonColor: '#1976d2',
        background: 'rgba(255,255,255,0.95)',
      });
      navigate('/dashboard');
    } else {
      setError('email', { message: 'E-posta veya şifre hatalı.' });
      setError('password', { message: 'E-posta veya şifre hatalı.' });
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Card
        sx={{
          width: '100%',
          maxWidth: 560,
          mx: 'auto',
          borderRadius: 4,
          // glassmorphism
          bgcolor: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          color: 'common.white',
          border: '1px solid rgba(255,255,255,0.15)',
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack spacing={1} alignItems="center" mb={1}>
            <span style={{ fontSize: 32 }}>📝</span>
            <Typography
              variant="h4"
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
              TodoApp
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              Hesabınıza giriş yapın
            </Typography>
          </Stack>

          <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2.5} mt={2}>
              <TextField
                label="E-posta"
                type="email"
                fullWidth
                variant="outlined"
                {...register('email', {
                  required: 'E-posta zorunludur.',
                  pattern: {
                    value: /^[A-Za-z0-9çÇğĞıİöÖşŞüÜ._%+-]+@(gmail\.com|hotmail\.com)$/i,
                    message: 'Sadece gmail.com veya hotmail.com',
                  },
                })}
                error={!!errors.email}
                helperText={errors.email?.message}
                InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.9)' } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'common.white',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                  },
                  '& .MuiFormHelperText-root': { color: '#ffd6d6' },
                }}
              />

              <TextField
                label="Şifre"
                type={showPwd ? 'text' : 'password'}
                fullWidth
                {...register('password', {
                  required: 'Şifre zorunludur.',
                  minLength: { value: 6, message: 'En az 6 karakter olmalı.' },
                })}
                error={!!errors.password}
                helperText={errors.password?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPwd((s) => !s)} edge="end" aria-label="şifreyi göster/gizle">
                        {showPwd ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.9)' } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'common.white',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                  },
                  '& .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.85)' },
                  '& .MuiFormHelperText-root': { color: '#ffd6d6' },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting || loading}
                startIcon={(isSubmitting || loading) ? <CircularProgress size={18} /> : undefined}
                sx={{ py: 1.2, fontWeight: 700 }}
              >
                Giriş Yap
              </Button>

              <Typography variant="body2" textAlign="center" sx={{ opacity: 0.9 }}>
                Hesabın yok mu?{' '}
                <Button component={Link} to="/register" variant="text" sx={{ color: 'info.main', fontWeight: 700 }}>
                  Kayıt Ol
                </Button>
              </Typography>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;
