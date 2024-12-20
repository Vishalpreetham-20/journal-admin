import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    allpageData: [],
    loading: false,
    error: null,
};
const allPageSlice = createSlice({
    name: 'allpage',
    initialState,
    reducers: {
        allpageListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        allpageListSuccess: (state, action) => {
            state.loading = false;
            state.allpageData = action.payload;
        },
        allpageListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { allpageListRequest, allpageListSuccess, allpageListFailure } = allPageSlice.actions;
export default allPageSlice.reducer;
