import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    journalData: [],
    loading: false,
    error: null,
};
const journalSlice = createSlice({
    name: 'journal',
    initialState,
    reducers: {
        journalListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        journalListSuccess: (state, action) => {
            state.loading = false;
            state.journalData = action.payload;
        },
        journalListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { journalListRequest, journalListSuccess, journalListFailure } = journalSlice.actions;
export default journalSlice.reducer;
