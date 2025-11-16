import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../index';
import { fetcher } from '../../../utils/fetcher';
import { storage } from '../../../utils/storage';
import { showToast } from '../../../utils/alerts';

import type { BaseResponse } from '../../../models/common/BaseResponse';
import type { LoginRequest } from '../../../models/auth/LoginRequest';
import type { RegisterRequest } from '../../../models/auth/RegisterRequest';
import type { UpdateUserRequest } from '../../../models/auth/UpdateUserRequest';
import type { GetUserResponse } from '../../../models/auth/GetUserResponse';

type AuthState = {
  token: string | null;
  user: GetUserResponse | null;
  loading: boolean;
};

const initialState: AuthState = {
  token: storage.getToken(),
  user: null,
  loading: false,
};

/* -------------------- Thunks -------------------- */
export const loginUser = createAsyncThunk<string, LoginRequest>(
  'auth/login',
  async (dto, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<string>>('/user/login', {
        method: 'POST',
        body: JSON.stringify(dto),
      });
      if (!res.success || !res.data) {
        showToast(res.message || 'Giriş başarısız', 'error');
        return rejectWithValue('fail');
      }
      showToast('Giriş başarılı', 'success');
      return res.data;
    } catch (e) {
      showToast('Sunucu hatası: giriş başarısız', 'error');
      return rejectWithValue(e);
    }
  }
);

export const registerUser = createAsyncThunk<boolean, RegisterRequest>(
  'auth/register',
  async (dto, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<boolean>>('/user/create-user', {
        method: 'POST',
        body: JSON.stringify(dto),
      });
      if (!res.success) {
        showToast(res.message || 'Kayıt başarısız', 'error');
        return rejectWithValue('fail');
      }
      showToast('Kayıt başarılı', 'success');
      return true;
    } catch (e) {
      showToast('Sunucu hatası: kayıt başarısız', 'error');
      return rejectWithValue(e);
    }
  }
);

export const getUser = createAsyncThunk<GetUserResponse>(
  'auth/getUser',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<GetUserResponse>>('/user/get-user');
      if (!res.success || !res.data) {
        return rejectWithValue('fail');
      }
      return res.data;
    } catch (e) {
      return rejectWithValue(e);
    }
  }
);

export const updateUser = createAsyncThunk<boolean, UpdateUserRequest>(
  'auth/updateUser',
  async (dto, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<boolean>>('/user/update-user', {
        method: 'PUT',
        body: JSON.stringify(dto),
      });
      if (!res.success) {
        showToast(res.message || 'Güncelleme başarısız', 'error');
        return rejectWithValue('fail');
      }
      showToast('Profil güncellendi', 'success');
      return true;
    } catch (e) {
      showToast('Sunucu hatası: güncelleme başarısız', 'error');
      return rejectWithValue(e);
    }
  }
);

export const deleteUser = createAsyncThunk<boolean>(
  'auth/deleteUser',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetcher<BaseResponse<boolean>>('/user/delete-user', {
        method: 'PUT',
      });
      if (!res.success) {
        showToast(res.message || 'Hesap kapatılamadı', 'error');
        return rejectWithValue('fail');
      }
      showToast('Hesabınız kapatıldı', 'success');
      return true;
    } catch (e) {
      showToast('Sunucu hatası: hesap kapatılamadı', 'error');
      return rejectWithValue(e);
    }
  }
);

/* -------------------- Slice -------------------- */
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      storage.removeToken();
      showToast('Çıkış yapıldı', 'success');
    },
  },
  extraReducers(builder) {
    builder
      /* login */
      .addCase(loginUser.pending, (s) => { s.loading = true; })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.loading = false;
        s.token = a.payload;
        storage.setToken(a.payload);
      })
      .addCase(loginUser.rejected, (s) => { s.loading = false; })

      /* register */
      .addCase(registerUser.pending, (s) => { s.loading = true; })
      .addCase(registerUser.fulfilled, (s) => { s.loading = false; })
      .addCase(registerUser.rejected, (s) => { s.loading = false; })

      /* getUser */
      .addCase(getUser.pending, (s) => { s.loading = true; })
      .addCase(getUser.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
      .addCase(getUser.rejected, (s) => { s.loading = false; })

      /* updateUser */
      .addCase(updateUser.pending, (s) => { s.loading = true; })
      .addCase(updateUser.fulfilled, (s) => { s.loading = false; })
      .addCase(updateUser.rejected, (s) => { s.loading = false; })

      /* deleteUser */
      .addCase(deleteUser.pending, (s) => { s.loading = true; })
      .addCase(deleteUser.fulfilled, (s) => {
        s.loading = false;
        s.token = null;
        s.user = null;
        storage.removeToken();
      })
      .addCase(deleteUser.rejected, (s) => { s.loading = false; });
  },
});

export default authSlice.reducer;

/* ------------------ Actions & Selectors ------------------ */
export const { logout } = authSlice.actions;

export const selectAuthToken = (state: RootState) => state.auth.token;
export const selectAuthLoading = (state: RootState) => state.auth.loading;
export const selectUser = (state: RootState) => state.auth.user;
