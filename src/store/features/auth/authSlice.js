import { createSlice } from '@reduxjs/toolkit';

const getInitialState = () => {
  const savedSession = localStorage.getItem('erpAuth');
  if (savedSession) {
    return JSON.parse(savedSession);
  }
  return {
    isAuthenticated: false,
    user: null,
  };
};

export const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialState(),
  reducers: {
    loginUser: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload; // Contains name, username, role, branch
      localStorage.setItem('erpAuth', JSON.stringify({ isAuthenticated: true, user: action.payload }));
    },
    logoutUser: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.removeItem('erpAuth');
    },
  },
});

export const { loginUser, logoutUser } = authSlice.actions;

export default authSlice.reducer;
