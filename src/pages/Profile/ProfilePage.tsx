import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../store';
import {
  getUser,
  updateUser,
  deleteUser,
  selectUser,
  selectAuthLoading,
} from '../../store/features/auth/authSlice';
import type { UpdateUserRequest } from '../../models/auth/UpdateUserRequest';
import { useForm } from 'react-hook-form';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Stack,
  Button,
  Divider,
  CircularProgress,
  Avatar,
  InputAdornment,
  IconButton,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Swal from 'sweetalert2';
import { showToast } from '../../utils/alerts';

const initials = (name?: string, surName?: string) =>
  `${(name?.[0] ?? '').toUpperCase()}${(surName?.[0] ?? '').toUpperCase()}` || 'U';

const GlassCard: React.FC<React.PropsWithChildren> = ({ children }) => (
  <Card
    sx={{
      borderRadius: 3,
      bgcolor: 'rgba(255,255,255,0.08)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.15)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
      height: '100%',
    }}
  >
    <CardContent>{children}</CardContent>
  </Card>
);

const GradientTitle: React.FC<{ text: string }> = ({ text }) => (
  <Typography
    variant="h4"
    fontWeight={900}
    sx={{
      background: 'linear-gradient(90deg,#ff9a9e,#fad0c4,#ff9a9e)',
      backgroundSize: '200%',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      animation: 'profTitle 8s linear infinite',
      '@keyframes profTitle': {
        '0%': { backgroundPosition: '0% 50%' },
        '50%': { backgroundPosition: '100% 50%' },
        '100%': { backgroundPosition: '0% 50%' },
      },
    }}
  >
    {text}
  </Typography>
);

const ProfilePage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(selectUser);
  const loading = useSelector(selectAuthLoading);
  const [showPwd, setShowPwd] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<UpdateUserRequest>({ defaultValues: { email: '', password: '' } });

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  useEffect(() => {
    if (user) reset({ email: user.email || '', password: '' });
  }, [user, reset]);

  const onSubmit = async (data: UpdateUserRequest) => {
    const res = await dispatch(updateUser(data));
    if (res.meta.requestStatus === 'fulfilled') {
      showToast('Bilgiler güncellendi', 'success');
      dispatch(getUser());
    } else {
      showToast('Güncelleme başarısız', 'error');
    }
  };

  const onDeactivate = async () => {
    const r = await Swal.fire({
      title: 'Hesabı kapat?',
      text: 'Bu işlem geri alınamaz.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Evet, kapat',
      cancelButtonText: 'Vazgeç',
      reverseButtons: true,
      background: 'rgba(255,255,255,0.95)',
    });
    if (!r.isConfirmed) return;
    const res = await dispatch(deleteUser());
    if (res.meta.requestStatus === 'fulfilled') {
      await Swal.fire({
        icon: 'success',
        title: 'Görüşmek üzere 👋',
        text: 'Hesabınız kapatıldı.',
        confirmButtonColor: '#1976d2',
        background: 'rgba(255,255,255,0.95)',
      });
      window.location.href = '/login';
    }
  };

  if (loading && !user) {
    return (
      <Box sx={{ p: 3, display: 'grid', placeItems: 'center', minHeight: 240 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', py: 3, px: { xs: 2, sm: 3, md: 4 } }}>
      <Stack direction="row" alignItems="center" justifyContent="flex-start" mb={3}>
        <GradientTitle text="Profil" />
        <Avatar sx={{ ml: 2, width: 56, height: 56, fontWeight: 800 }}>
          {initials(user?.name, user?.surName)}
        </Avatar>
      </Stack>

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
        <Box sx={{ flex: '1 1 380px' }}>
          <GlassCard>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar sx={{ width: 64, height: 64, fontWeight: 900 }}>
                {initials(user?.name, user?.surName)}
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight={800}>
                  {user?.name} {user?.surName}
                </Typography>
                <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
              </Box>
            </Stack>
            <Divider sx={{ my: 2, opacity: 0.3 }} />
            <Typography variant="body2" color="text.secondary">
              Bu panelden e-posta ve şifreni güncelleyebilirsin.
            </Typography>
          </GlassCard>
        </Box>

        <Box sx={{ flex: '1 1 380px' }}>
          <GlassCard>
            <Typography variant="h6" fontWeight={800} mb={1.5}>Bilgileri Güncelle</Typography>

            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={2}>
                <TextField
                  label="E-posta"
                  type="email"
                  {...register('email', {
                    required: 'E-posta zorunludur.',
                    pattern: {
                      value: /^[A-Za-z0-9çÇğĞıİöÖşŞüÜ._%+-]+@(gmail\.com|hotmail\.com)$/i,
                      message: 'Sadece gmail.com veya hotmail.com',
                    },
                  })}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />

                <TextField
                  label="Yeni Şifre"
                  type={showPwd ? 'text' : 'password'}
                  {...register('password', { minLength: { value: 6, message: 'En az 6 karakter olmalı.' } })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPwd((s) => !s)} edge="end">
                          {showPwd ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Stack direction="row" spacing={2}>
                  <Button type="submit" variant="contained" disabled={isSubmitting || loading}>
                    Kaydet
                  </Button>
                  <Button variant="outlined" color="error" onClick={onDeactivate}>
                    Hesabı Kapat
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </GlassCard>
        </Box>
      </Stack>
    </Box>
  );
};

export default ProfilePage;
