import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    articleVolumeissueData: [],
    loading: false,
    error: null,
};
const articleVolumeIssueSlice = createSlice({
    name: 'articleVolumeIssue',
    initialState,
    reducers: {
        articleVolumeIssueListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        articleVolumeIssueListSuccess: (state, action) => {
            state.loading = false;
            state.articleVolumeissueData = action.payload;
        },
        articleVolumeIssueListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { articleVolumeIssueListRequest, articleVolumeIssueListSuccess, articleVolumeIssueListFailure } = articleVolumeIssueSlice.actions;
export default articleVolumeIssueSlice.reducer;
