import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    articlePreviewData: [],
    loading: false,
    error: null,
};
const articlePreviewSlice = createSlice({
    name: 'articlePreview',
    initialState,
    reducers: {
        articlePreviewListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        articlePreviewListSuccess: (state, action) => {
            state.loading = false;
            state.articlePreviewData = action.payload;
        },
        articlePreviewListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { articlePreviewListRequest, articlePreviewListSuccess, articlePreviewListFailure } = articlePreviewSlice.actions;
export default articlePreviewSlice.reducer;
