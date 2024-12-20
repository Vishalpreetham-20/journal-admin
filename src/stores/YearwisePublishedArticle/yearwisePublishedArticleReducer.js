import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    yearwisePublishedArticleData: [],
    loading: false,
    error: null,
};
const yearwisePublishedArticleSlice = createSlice({
    name: 'yearwisePublishedArticle',
    initialState,
    reducers: {
        yearwisePublishedArticleListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        yearwisePublishedArticleListSuccess: (state, action) => {
            state.loading = false;
            state.yearwisePublishedArticleData = action.payload;
        },
        yearwisePublishedArticleListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { yearwisePublishedArticleListRequest, yearwisePublishedArticleListSuccess, yearwisePublishedArticleListFailure } = yearwisePublishedArticleSlice.actions;
export default yearwisePublishedArticleSlice.reducer;
