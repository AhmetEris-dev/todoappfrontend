import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './features/ui/uiSlice';
import authReducer from './features/auth/authSlice'; 
import taskReducer from './features/task/taskSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer, 
     task: taskReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
