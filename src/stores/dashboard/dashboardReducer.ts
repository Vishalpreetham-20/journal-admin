import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { object } from 'yup';

interface DashbiardData {
  dashboardData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: DashbiardData = {
                                    dashboardData: object,
                                    loading: false,
                                    error: null,
                                  };



const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    dashboardRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    dashboardSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.dashboardData = action.payload;
    },
    dashboardFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { dashboardRequest, dashboardSuccess, dashboardFailure } = dashboardSlice.actions;
export default dashboardSlice.reducer;