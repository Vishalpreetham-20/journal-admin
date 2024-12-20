import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    articleData: [],
    loading: false,
    error: null,
};
const articleSlice = createSlice({
    name: 'article',
    initialState,
    reducers: {
        articleListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        articleListSuccess: (state, action) => {
            state.loading = false;
            state.articleData = action.payload;
        },
        articleListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { articleListRequest, articleListSuccess, articleListFailure } = articleSlice.actions;
export default articleSlice.reducer;
