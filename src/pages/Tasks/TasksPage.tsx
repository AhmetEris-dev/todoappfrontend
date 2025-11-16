import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  TextField,
  Button,
  Divider,
  Chip,
  IconButton,
  Tooltip,
  CircularProgress,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import DeleteIcon from '@mui/icons-material/Delete';
import AddTaskIcon from '@mui/icons-material/AddTask';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';

import type { AppDispatch } from '../../store';
import {
  getAllActiveTasks,
  getAllCompletedTasks,
  createTask,
  deleteTask,
  completeTask,
  selectActiveTasks,
  selectCompletedTasks,
  selectTaskLoading,
} from '../../store/features/task/taskSlice';
import type { CreateTaskRequest } from '../../models/task/CreateTaskRequest';
import { showToast } from '../../utils/alerts';

/** ---------- UI helpers ---------- */
const GradientTitle: React.FC<{ text: string }> = ({ text }) => (
  <Typography
    variant="h4"
    fontWeight={900}
    sx={{
      background: 'linear-gradient(90deg,#00c6ff,#8a2be2,#00c6ff)',
      backgroundSize: '200%',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      animation: 'taskTitle 8s linear infinite',
      '@keyframes taskTitle': {
        '0%': { backgroundPosition: '0% 50%' },
        '50%': { backgroundPosition: '100% 50%' },
        '100%': { backgroundPosition: '0% 50%' },
      },
    }}
  >
    {text}
  </Typography>
);

type TaskCardProps = {
  title: string;
  description?: string;
  state: 'ACTIVE' | 'COMPLETED';
  onComplete?: () => void;
  onDelete?: () => void;
};

const TaskCard: React.FC<TaskCardProps> = ({ title, description, state, onComplete, onDelete }) => {
  const isCompleted = state === 'COMPLETED';

  return (
    <Card
      sx={{
        borderRadius: 3,
        bgcolor: (theme) =>
          isCompleted
            ? theme.palette.mode === 'dark'
              ? 'rgba(46, 204, 113, 0.06)'
              : 'rgba(46, 204, 113, 0.10)'
            : theme.palette.mode === 'dark'
            ? 'rgba(241, 196, 15, 0.06)'
            : 'rgba(241, 196, 15, 0.10)',
        border: (theme) =>
          `1px solid ${
            isCompleted
              ? theme.palette.success.main + (theme.palette.mode === 'dark' ? '55' : '66')
              : theme.palette.warning.main + (theme.palette.mode === 'dark' ? '55' : '66')
          }`,
        boxShadow: '0 10px 30px rgba(0,0,0,0.30)',
        overflow: 'hidden',
        transition: 'transform .18s ease, box-shadow .18s ease',
        '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 16px 36px rgba(0,0,0,0.45)' },
        position: 'relative',
      }}
    >
      {/* sol renk şeridi */}
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 6,
          bgcolor: isCompleted ? 'success.main' : 'warning.main',
          opacity: 0.9,
        }}
      />
      <CardContent sx={{ pl: 2.5 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={1.5}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            {isCompleted ? <CheckCircleIcon color="success" /> : <PendingIcon color="warning" />}

            <Box>
              <Typography
                variant="h6"
                fontWeight={800}
                sx={{
                  textDecoration: isCompleted ? 'line-through' : 'none',
                  opacity: isCompleted ? 0.7 : 1,
                }}
              >
                {title}
              </Typography>
              {description && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    textDecoration: isCompleted ? 'line-through' : 'none',
                    opacity: isCompleted ? 0.7 : 0.9,
                  }}
                >
                  {description}
                </Typography>
              )}
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              size="small"
              label={isCompleted ? 'Tamamlandı' : 'Aktif'}
              color={isCompleted ? 'success' : 'warning'}
              sx={{ fontWeight: 700 }}
            />
            {!isCompleted && onComplete && (
              <Tooltip title="Tamamla">
                <IconButton color="success" onClick={onComplete}>
                  <CheckCircleIcon />
                </IconButton>
              </Tooltip>
            )}
            {onDelete && (
              <Tooltip title="Sil">
                <IconButton color="error" onClick={onDelete}>
                  <DeleteIcon />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

/** ---------- Page ---------- */
const TasksPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const activeTasks = useSelector(selectActiveTasks) ?? [];
  const completedTasks = useSelector(selectCompletedTasks) ?? [];
  const loading = useSelector(selectTaskLoading);

  const [search, setSearch] = useState('');
  const [newTask, setNewTask] = useState<CreateTaskRequest>({ title: '', description: '' });
  const [view, setView] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    dispatch(getAllActiveTasks());
    dispatch(getAllCompletedTasks());
  }, [dispatch]);

  const handleCreate = async () => {
    if (!newTask.title.trim()) return showToast('Başlık boş olamaz', 'error');
    const res = await dispatch(createTask(newTask));
    if (res.meta.requestStatus === 'fulfilled') {
      showToast('Yeni görev eklendi', 'success');
      setNewTask({ title: '', description: '' });
      dispatch(getAllActiveTasks());
    }
  };

  const askDelete = async (id: number) => {
    const res = await Swal.fire({
      title: 'Silmek istiyor musun?',
      text: 'Bu işlem geri alınamaz!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Evet, sil',
      cancelButtonText: 'Vazgeç',
      background: 'rgba(255,255,255,0.95)',
    });
    if (!res.isConfirmed) return null;
    return dispatch(deleteTask(id));
  };

  const handleDelete = async (id: number) => {
    const del = await askDelete(id);
    if (del && del.meta.requestStatus === 'fulfilled') {
      showToast('Görev silindi', 'success');
      dispatch(getAllActiveTasks());
      dispatch(getAllCompletedTasks());
    }
  };

  const handleComplete = async (id: number) => {
    const done = await dispatch(completeTask(id));
    if (done.meta.requestStatus === 'fulfilled') {
      showToast('Görev tamamlandı 🎯', 'success');
      dispatch(getAllActiveTasks());
      dispatch(getAllCompletedTasks());
    }
  };

  // filtre
  const filterBySearch = (list: typeof activeTasks) =>
    list.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  const visibleActive = filterBySearch(activeTasks);
  const visibleCompleted = filterBySearch(completedTasks);

  return (
    <Box sx={{ py: 3, px: { xs: 2, sm: 3, md: 4 } }}>
      <GradientTitle text="Görevlerim" />

      {/* Arama & Filtre */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mt={2} mb={2} alignItems="center">
        <TextField
          fullWidth
          placeholder="Görev ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ opacity: 0.6 }} />
              </InputAdornment>
            ),
          }}
          sx={(theme) => ({
            maxWidth: 420,
            borderRadius: 2,
            // LIGHT MODE
            ...(theme.palette.mode === 'light' && {
              bgcolor: 'rgba(0,0,0,0.03)',
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: 'rgba(0,0,0,0.12)' },
                '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.28)' },
              },
            }),
            // DARK MODE
            ...(theme.palette.mode === 'dark' && {
              bgcolor: 'rgba(255,255,255,0.06)',
              '& .MuiOutlinedInput-root': {
                color: 'common.white',
                '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.4)' },
              },
            }),
          })}
        />

        <Stack direction="row" spacing={1}>
          <Chip label="Tümü" onClick={() => setView('all')} color={view === 'all' ? 'info' : 'default'} />
          <Chip
            label="Aktif"
            onClick={() => setView('active')}
            color={view === 'active' ? 'warning' : 'default'}
            icon={<PendingIcon />}
          />
          <Chip
            label="Tamamlanan"
            onClick={() => setView('completed')}
            color={view === 'completed' ? 'success' : 'default'}
            icon={<DoneAllIcon />}
          />
        </Stack>
      </Stack>

      {/* Yeni Görev */}
      <Card
        sx={{
          borderRadius: 3,
          bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.03)'),
          border: (theme) =>
            `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)'}`,
          boxShadow: (theme) => (theme.palette.mode === 'dark' ? '0 10px 30px rgba(0,0,0,0.35)' : 'none'),
        }}
      >
        <CardContent>
          <Typography variant="h6" fontWeight={800} gutterBottom>
            Yeni Görev Ekle
          </Typography>
          <Stack spacing={2}>
            <TextField
              label="Başlık"
              fullWidth
              value={newTask.title}
              onChange={(e) => setNewTask((p) => ({ ...p, title: e.target.value }))}
            />
            <TextField
              label="Açıklama"
              fullWidth
              multiline
              minRows={2}
              value={newTask.description}
              onChange={(e) => setNewTask((p) => ({ ...p, description: e.target.value }))}
            />
            <Button startIcon={<AddTaskIcon />} variant="contained" onClick={handleCreate} sx={{ alignSelf: 'flex-end' }}>
              Ekle
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Divider sx={{ my: 3, opacity: 0.3 }} />

      {/* Listeler */}
      {loading ? (
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 200 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {view === 'active' && (
            <>
              <Typography variant="overline" sx={{ opacity: 0.8 }}>AKTİF GÖREVLER ({visibleActive.length})</Typography>
              <Stack spacing={1.5} mt={1}>
                {visibleActive.map((t) => (
                  <TaskCard
                    key={t.id}
                    title={t.title}
                    description={t.description}
                    state="ACTIVE"
                    onComplete={() => handleComplete(t.id!)}
                    onDelete={() => handleDelete(t.id!)}
                  />
                ))}
              </Stack>
            </>
          )}

          {view === 'completed' && (
            <>
              <Typography variant="overline" sx={{ opacity: 0.8 }}>TAMAMLANAN GÖREVLER ({visibleCompleted.length})</Typography>
              <Stack spacing={1.5} mt={1}>
                {visibleCompleted.map((t) => (
                  <TaskCard
                    key={t.id}
                    title={t.title}
                    description={t.description}
                    state="COMPLETED"
                    onDelete={() => handleDelete(t.id!)}
                  />
                ))}
              </Stack>
            </>
          )}

          {view === 'all' && (
            <Stack spacing={3}>
              <Box>
                <Typography variant="overline" sx={{ opacity: 0.8 }}>
                  AKTİF GÖREVLER ({visibleActive.length})
                </Typography>
                <Stack spacing={1.5} mt={1}>
                  {visibleActive.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">Aktif görev yok.</Typography>
                  ) : (
                    visibleActive.map((t) => (
                      <TaskCard
                        key={t.id}
                        title={t.title}
                        description={t.description}
                        state="ACTIVE"
                        onComplete={() => handleComplete(t.id!)}
                        onDelete={() => handleDelete(t.id!)}
                      />
                    ))
                  )}
                </Stack>
              </Box>

              <Box>
                <Typography variant="overline" sx={{ opacity: 0.8 }}>
                  TAMAMLANAN GÖREVLER ({visibleCompleted.length})
                </Typography>
                <Stack spacing={1.5} mt={1}>
                  {visibleCompleted.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">Henüz tamamlanan görev yok.</Typography>
                  ) : (
                    visibleCompleted.map((t) => (
                      <TaskCard
                        key={t.id}
                        title={t.title}
                        description={t.description}
                        state="COMPLETED"
                        onDelete={() => handleDelete(t.id!)}
                      />
                    ))
                  )}
                </Stack>
              </Box>
            </Stack>
          )}
        </>
      )}
    </Box>
  );
};

export default TasksPage;
