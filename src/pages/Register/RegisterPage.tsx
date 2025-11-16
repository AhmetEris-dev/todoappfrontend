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
import { registerUser, selectAuthLoading } from '../../store/features/auth/authSlice';
import type { RegisterRequest } from '../../models/auth/RegisterRequest';

type FormValues = RegisterRequest & { confirmPassword: string };

const RegisterPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const loading = useSelector(selectAuthLoading);

  const [showPwd, setShowPwd] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { name: '', surname: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: FormValues) => {
    const { confirmPassword, ...payload } = data;
    const res = await dispatch(registerUser(payload));
    if (res.meta.requestStatus === 'fulfilled') {
      await Swal.fire({
        icon: 'success',
        title: 'Kayıt Tamamlandı 🎉',
        text: 'Hesabınız oluşturuldu! Giriş yapabilirsiniz.',
        confirmButtonColor: '#1976d2',
        background: 'rgba(255,255,255,0.95)',
      });
      navigate('/login');
    } else {
      setError('email', { message: 'Kayıt başarısız. Bilgileri kontrol edin.' });
    }
  };

  const password = watch('password');

  return (
    <Box sx={{ width: '100%' }}>
      <Card
        sx={{
          width: '100%',
          maxWidth: 640,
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
              Hızlıca kayıt olun
            </Typography>
          </Stack>

          <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2.5} mt={2}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  label="Ad"
                  fullWidth
                  {...register('name', { required: 'Ad zorunludur.' })}
                  error={!!errors.name}
                  helperText={errors.name?.message}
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
                  label="Soyad"
                  fullWidth
                  {...register('surname', { required: 'Soyad zorunludur.' })}
                  error={!!errors.surname}
                  helperText={errors.surname?.message}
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
              </Stack>

              <TextField
                label="E-posta"
                type="email"
                fullWidth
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

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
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
                    '& .MuiFormHelperText-root': { color: '#ffd6d6' },
                  }}
                />

                <TextField
                  label="Şifre (Tekrar)"
                  type={showPwd2 ? 'text' : 'password'}
                  fullWidth
                  {...register('confirmPassword', {
                    required: 'Şifre tekrarı zorunludur.',
                    validate: (v) => v === password || 'Şifreler eşleşmiyor.',
                  })}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPwd2((s) => !s)} edge="end" aria-label="şifre tekrarı göster/gizle">
                          {showPwd2 ? <VisibilityOff /> : <Visibility />}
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
                    '& .MuiFormHelperText-root': { color: '#ffd6d6' },
                  }}
                />
              </Stack>

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting || loading}
                startIcon={(isSubmitting || loading) ? <CircularProgress size={18} /> : undefined}
                sx={{ py: 1.2, fontWeight: 700 }}
              >
                Kayıt Ol
              </Button>

              <Typography variant="body2" textAlign="center" sx={{ opacity: 0.9 }}>
                Zaten hesabın var mı?{' '}
                <Button component={Link} to="/login" variant="text" sx={{ color: 'info.main', fontWeight: 700 }}>
                  Giriş Yap
                </Button>
              </Typography>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegisterPage;
