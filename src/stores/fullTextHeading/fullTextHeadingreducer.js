import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    fullTextHeadingData: [],
    loading: false,
    error: null,
};
const fullTextHeadingSlice = createSlice({
    name: 'fullTextHeading',
    initialState,
    reducers: {
        fullTextHeadingRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        fullTextHeadingSuccess: (state, action) => {
            state.loading = false;
            state.fullTextHeadingData = action.payload;
        },
        fullTextHeadingFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { fullTextHeadingRequest, fullTextHeadingSuccess, fullTextHeadingFailure } = fullTextHeadingSlice.actions;
export default fullTextHeadingSlice.reducer;
