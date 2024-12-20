import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    authorData: [],
    loading: false,
    error: null,
};
const authorSlice = createSlice({
    name: 'author',
    initialState,
    reducers: {
        authorListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        authorListSuccess: (state, action) => {
            state.loading = false;
            state.authorData = action.payload;
        },
        authorListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { authorListRequest, authorListSuccess, authorListFailure } = authorSlice.actions;
export default authorSlice.reducer;
