import React, { useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Chip,
  CircularProgress,
  Divider,
} from '@mui/material';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import AllInboxIcon from '@mui/icons-material/AllInbox';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { AppDispatch } from '../../store';

import {
  getAllActiveTasks,
  getAllCompletedTasks,
  selectActiveTasks,
  selectCompletedTasks,
  selectTaskLoading,
} from '../../store/features/task/taskSlice';

const GlassCard: React.FC<React.PropsWithChildren<{ glow?: 'success' | 'warning' | 'info' }>> = ({ children, glow }) => (
  <Card
    sx={{
      borderRadius: 3,
      bgcolor: 'rgba(255,255,255,0.08)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.15)',
      boxShadow: `0 10px 30px rgba(0,0,0,0.35)`,
      transition: 'transform .2s ease, box-shadow .2s ease',
      '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 16px 36px rgba(0,0,0,0.45)' },
      ...(glow === 'success' && { outline: '1px solid rgba(46, 204, 113, .25)' }),
      ...(glow === 'warning' && { outline: '1px solid rgba(241, 196, 15, .25)' }),
      ...(glow === 'info' && { outline: '1px solid rgba(52, 152, 219, .25)' }),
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
      background: 'linear-gradient(90deg,#00c6ff,#8a2be2,#00c6ff)',
      backgroundSize: '200%',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      animation: 'dashTitle 8s linear infinite',
      '@keyframes dashTitle': {
        '0%': { backgroundPosition: '0% 50%' },
        '50%': { backgroundPosition: '100% 50%' },
        '100%': { backgroundPosition: '0% 50%' },
      },
    }}
  >
    {text}
  </Typography>
);

const DashboardPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const nav = useNavigate();

  const loading = useSelector(selectTaskLoading);
  const active = useSelector(selectActiveTasks) ?? [];
  const completed = useSelector(selectCompletedTasks) ?? [];
  const total = (active?.length || 0) + (completed?.length || 0);

  useEffect(() => {
    dispatch(getAllActiveTasks());
    dispatch(getAllCompletedTasks());
  }, [dispatch]);

  return (
    <Box
      sx={{
        width: '100%',
        py: 3,
        px: { xs: 2, sm: 3, md: 4 }, // sadece küçük bir iç boşluk
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="flex-start" mb={3}>
        <GradientTitle text="Genel Bakış" />
      </Stack>

      {loading ? (
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Stack
          direction="row"
          spacing={3}
          flexWrap="wrap"
          sx={{ '& > *': { flex: '1 1 320px', minWidth: 0 } }} // tam genişliğe yayılsın
        >
          <GlassCard glow="info">
            <Stack direction="row" alignItems="center" spacing={2}>
              <AllInboxIcon sx={{ fontSize: 36 }} />
              <Box>
                <Typography variant="h6" fontWeight={800}>Tüm Görevler</Typography>
                <Typography variant="h3" fontWeight={900}>{total}</Typography>
              </Box>
            </Stack>
            <Divider sx={{ my: 2, opacity: 0.3 }} />
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip label={`Aktif: ${active.length}`} color="warning" />
              <Chip label={`Tamamlanan: ${completed.length}`} color="success" />
            </Stack>
            <Stack direction="row" justifyContent="flex-end" mt={2}>
              <Button variant="contained" onClick={() => nav('/tasks')}>Görevleri Gör</Button>
            </Stack>
          </GlassCard>

          <GlassCard glow="warning">
            <Stack direction="row" alignItems="center" spacing={2}>
              <PendingActionsIcon sx={{ fontSize: 36, color: 'warning.main' }} />
              <Box>
                <Typography variant="h6" fontWeight={800}>Aktif Görevler</Typography>
                <Typography variant="h3" fontWeight={900}>{active.length}</Typography>
              </Box>
            </Stack>
            <Divider sx={{ my: 2, opacity: 0.3 }} />
            <Typography variant="body2" color="text.secondary">Hemen tamamla!</Typography>
            <Stack direction="row" justifyContent="flex-end" mt={2}>
              <Button variant="outlined" color="warning" onClick={() => nav('/tasks')}>
                Detaylar
              </Button>
            </Stack>
          </GlassCard>

          <GlassCard glow="success">
            <Stack direction="row" alignItems="center" spacing={2}>
              <AssignmentTurnedInIcon sx={{ fontSize: 36, color: 'success.main' }} />
              <Box>
                <Typography variant="h6" fontWeight={800}>Tamamlanan Görevler</Typography>
                <Typography variant="h3" fontWeight={900}>{completed.length}</Typography>
              </Box>
            </Stack>
            <Divider sx={{ my: 2, opacity: 0.3 }} />
            <Typography variant="body2" color="text.secondary">Harika gidiyorsun 🎉</Typography>
            <Stack direction="row" justifyContent="flex-end" mt={2}>
              <Button variant="outlined" color="success" onClick={() => nav('/tasks')}>
                Görüntüle
              </Button>
            </Stack>
          </GlassCard>
        </Stack>
      )}
    </Box>
  );
};

export default DashboardPage;
