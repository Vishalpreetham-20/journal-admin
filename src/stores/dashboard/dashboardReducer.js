import { createSlice } from '@reduxjs/toolkit';
import { object } from 'yup';
let initialState = {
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
        dashboardSuccess: (state, action) => {
            state.loading = false;
            state.dashboardData = action.payload;
        },
        dashboardFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { dashboardRequest, dashboardSuccess, dashboardFailure } = dashboardSlice.actions;
export default dashboardSlice.reducer;
