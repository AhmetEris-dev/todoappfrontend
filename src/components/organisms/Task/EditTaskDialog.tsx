import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Stack
} from '@mui/material';
import { useForm } from 'react-hook-form';
import type { UpdateTaskRequest } from '../../../models/task/UpdateTaskRequest';

type Props = {
  open: boolean;
  onClose: () => void;
  initial: { title: string; description: string };
  onUpdate: (data: UpdateTaskRequest) => Promise<boolean>;
};

const EditTaskDialog: React.FC<Props> = ({ open, onClose, initial, onUpdate }) => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<UpdateTaskRequest>({ defaultValues: initial });

  React.useEffect(() => { reset(initial); }, [initial, reset]);

  const submit = async (data: UpdateTaskRequest) => {
    const ok = await onUpdate(data);
    if (ok) onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Görevi Düzenle</DialogTitle>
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

export default EditTaskDialog;
