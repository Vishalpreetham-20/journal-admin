import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  login_user: any; // Define your user state
  loading: boolean;
  isAuthenticated : boolean,
  error: string | null;
}
const storedUserData = localStorage.getItem('userData');
let initialState: AuthState;

if (storedUserData !== null) {
  try {
    const parsedUserData = JSON.parse(storedUserData);
    initialState = {
      login_user: parsedUserData,
      loading: false,
      isAuthenticated: true,
      error: null,
    };
  } catch (error) {
    console.error("Error parsing stored user data:", error);
    initialState = {
      login_user: null,
      loading: false,
      isAuthenticated: false,
      error: "Error parsing stored user data",
    };
  }
} else {
  initialState = {
    login_user: null,
    loading: false,
    isAuthenticated: false,
    error: null,
  };
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.login_user = action.payload;
      localStorage.setItem('userData', JSON.stringify(action.payload));
      localStorage.setItem('accessToken', action.payload.accessToken);
      localStorage.setItem('refreshToken', action.payload.refreshToken);
      window.location.reload(); 
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { loginRequest, loginSuccess, loginFailure } = authSlice.actions;
export default authSlice.reducer;