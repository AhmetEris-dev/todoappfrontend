import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../index';
import { fetcher } from '../../../utils/fetcher';
import { showToast } from '../../../utils/alerts';

import type { BaseResponse } from '../../../models/common/BaseResponse';
import type { CreateTaskRequest } from '../../../models/task/CreateTaskRequest';
import type { UpdateTaskRequest } from '../../../models/task/UpdateTaskRequest';
import type { GetTaskResponse } from '../../../models/task/GetTaskResponse';

type TaskState = {
  active: GetTaskResponse[];
  completed: GetTaskResponse[];
  loading: boolean;
};

const initialState: TaskState = {
  active: [],
  completed: [],
  loading: false,
};

/* -------------------- Thunks -------------------- */
export const getAllActiveTasks = createAsyncThunk<GetTaskResponse[]>(
  'task/getAllActive',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<GetTaskResponse[]>>('/task/get-all-active-tasks');
      return res.data ?? [];
    } catch (err) {
      showToast('Aktif görevler alınamadı.', 'error');
      return rejectWithValue(err);
    }
  }
);

export const getAllCompletedTasks = createAsyncThunk<GetTaskResponse[]>(
  'task/getAllCompleted',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<GetTaskResponse[]>>('/task/get-all-completed-tasks');
      return res.data ?? [];
    } catch (err) {
      showToast('Tamamlanan görevler alınamadı.', 'error');
      return rejectWithValue(err);
    }
  }
);

export const createTask = createAsyncThunk<boolean, CreateTaskRequest>(
  'task/create',
  async (dto, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<boolean>>('/task/create-task', {
        method: 'POST',
        body: JSON.stringify(dto),
      });
      if (res.success) showToast('Görev oluşturuldu.', 'success');
      else showToast('Görev oluşturulamadı.', 'error');
      return res.data ?? false;
    } catch (err) {
      showToast('Sunucu hatası: görev oluşturulamadı.', 'error');
      return rejectWithValue(err);
    }
  }
);

export const completeTask = createAsyncThunk<boolean, number>(
  'task/complete',
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<boolean>>(`/task/completed-task/${id}`, {
        method: 'PATCH',
      });
      if (res.success) showToast('Görev tamamlandı.', 'success');
      else showToast('Görev tamamlanamadı.', 'error');
      return res.data ?? false;
    } catch (err) {
      showToast('Sunucu hatası: görev tamamlanamadı.', 'error');
      return rejectWithValue(err);
    }
  }
);

export const deleteTask = createAsyncThunk<boolean, number>(
  'task/delete',
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<boolean>>(`/task/delete-task/${id}`, {
        method: 'DELETE',
      });
      if (res.success) showToast('Görev silindi.', 'success');
      else showToast('Görev silinemedi.', 'error');
      return res.data ?? false;
    } catch (err) {
      showToast('Sunucu hatası: görev silinemedi.', 'error');
      return rejectWithValue(err);
    }
  }
);

export const updateTask = createAsyncThunk<boolean, { id: number; dto: UpdateTaskRequest }>(
  'task/update',
  async ({ id, dto }, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<boolean>>(`/task/update-task/${id}`, {
        method: 'PUT',
        body: JSON.stringify(dto),
      });
      if (res.success) showToast('Görev güncellendi.', 'success');
      else showToast('Görev güncellenemedi.', 'error');
      return res.data ?? false;
    } catch (err) {
      showToast('Sunucu hatası: görev güncellenemedi.', 'error');
      return rejectWithValue(err);
    }
  }
);

/* -------------------- Slice -------------------- */
const taskSlice = createSlice({
  name: 'task',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAllActiveTasks.pending, (s) => { s.loading = true; })
      .addCase(getAllActiveTasks.fulfilled, (s, a) => { s.active = a.payload; s.loading = false; })
      .addCase(getAllActiveTasks.rejected, (s) => { s.loading = false; })

      .addCase(getAllCompletedTasks.pending, (s) => { s.loading = true; })
      .addCase(getAllCompletedTasks.fulfilled, (s, a) => { s.completed = a.payload; s.loading = false; })
      .addCase(getAllCompletedTasks.rejected, (s) => { s.loading = false; })

      .addCase(createTask.pending, (s) => { s.loading = true; })
      .addCase(createTask.fulfilled, (s) => { s.loading = false; })
      .addCase(createTask.rejected, (s) => { s.loading = false; })

      .addCase(completeTask.pending, (s) => { s.loading = true; })
      .addCase(completeTask.fulfilled, (s) => { s.loading = false; })
      .addCase(completeTask.rejected, (s) => { s.loading = false; })

      .addCase(deleteTask.pending, (s) => { s.loading = true; })
      .addCase(deleteTask.fulfilled, (s) => { s.loading = false; })
      .addCase(deleteTask.rejected, (s) => { s.loading = false; })

      .addCase(updateTask.pending, (s) => { s.loading = true; })
      .addCase(updateTask.fulfilled, (s) => { s.loading = false; })
      .addCase(updateTask.rejected, (s) => { s.loading = false; });
  },
});

export default taskSlice.reducer;

/* ------------------ Selectors ------------------ */
export const selectTaskLoading = (state: RootState) => state.task.loading;
export const selectActiveTasks = (state: RootState) => state.task.active;
export const selectCompletedTasks = (state: RootState) => state.task.completed;
