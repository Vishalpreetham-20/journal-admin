import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    journalClassificationData: [],
    loading: false,
    error: null,
};
const journaClassificationlSlice = createSlice({
    name: 'journalclassification',
    initialState,
    reducers: {
        journalClassificationListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        journalClassificationListSuccess: (state, action) => {
            state.loading = false;
            state.journalClassificationData = action.payload;
        },
        journalClassificationListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { journalClassificationListRequest, journalClassificationListSuccess, journalClassificationListFailure } = journaClassificationlSlice.actions;
export default journaClassificationlSlice.reducer;
