import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ReporterState {
  reporterData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

const storedUserData = localStorage.getItem('userData');
let initialState: ReporterState = {
                                    reporterData: [],
                                    loading: false,
                                    error: null,
                                  };



const reporterSlice = createSlice({
  name: 'reporter',
  initialState,
  reducers: {
    reporterListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    reporterListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.reporterData = action.payload;
    },
    reporterListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { reporterListRequest, reporterListSuccess, reporterListFailure } = reporterSlice.actions;
export default reporterSlice.reducer;