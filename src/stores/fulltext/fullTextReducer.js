import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    fullTextData: [],
    loading: false,
    error: null,
};
const fullTextSlice = createSlice({
    name: 'fullText',
    initialState,
    reducers: {
        fullTextRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        fullTextSuccess: (state, action) => {
            state.loading = false;
            state.fullTextData = action.payload;
        },
        fullTextFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { fullTextRequest, fullTextSuccess, fullTextFailure } = fullTextSlice.actions;
export default fullTextSlice.reducer;
