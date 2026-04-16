import { configureStore } from '@reduxjs/toolkit';
import erpReducer from './features/erp/erpSlice';
import authReducer from './features/auth/authSlice';

export const store = configureStore({
  reducer: {
    erp: erpReducer,
    auth: authReducer,
  },
});
