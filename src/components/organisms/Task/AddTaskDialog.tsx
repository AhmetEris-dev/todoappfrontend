import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Stack
} from '@mui/material';
import { useForm } from 'react-hook-form';
import type { CreateTaskRequest } from '../../../models/task/CreateTaskRequest';

type Props = {
  open: boolean;
  onClose: () => void;
  onCreate: (data: CreateTaskRequest) => Promise<boolean>;
};

const AddTaskDialog: React.FC<Props> = ({ open, onClose, onCreate }) => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<CreateTaskRequest>({ defaultValues: { title: '', description: '' } });

  const submit = async (data: CreateTaskRequest) => {
    const ok = await onCreate(data);
    if (ok) { reset(); onClose(); }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Yeni Görev Ekle</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Başlık" fullWidth
            {...register('title', { required: 'Başlık zorunludur.' })}
            error={!!errors.title} helperText={errors.title?.message}
          />
          <TextField
            label="Açıklama" fullWidth multiline rows={3}
            {...register('description', { required: 'Açıklama zorunludur.' })}
            error={!!errors.description} helperText={errors.description?.message}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">Vazgeç</Button>
        <Button onClick={handleSubmit(submit)} variant="contained" disabled={isSubmitting}>
          Kaydet
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddTaskDialog;
