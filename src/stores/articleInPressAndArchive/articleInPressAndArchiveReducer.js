import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    articlePressArchiveData: [],
    loading: false,
    error: null,
};
const articlePressArchiveSlice = createSlice({
    name: 'articlePressArchive',
    initialState,
    reducers: {
        articlePressArchiveListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        articlePressArchiveListSuccess: (state, action) => {
            state.loading = false;
            state.articlePressArchiveData = action.payload;
        },
        articlePressArchiveListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { articlePressArchiveListRequest, articlePressArchiveListSuccess, articlePressArchiveListFailure } = articlePressArchiveSlice.actions;
export default articlePressArchiveSlice.reducer;
