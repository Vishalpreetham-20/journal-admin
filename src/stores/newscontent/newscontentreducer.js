import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    newscontentData: [],
    loading: false,
    error: null,
};
const newscontentSlice = createSlice({
    name: 'newscontent',
    initialState,
    reducers: {
        newscontentListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        newscontentListSuccess: (state, action) => {
            state.loading = false;
            state.newscontentData = action.payload;
        },
        newscontentListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { newscontentListRequest, newscontentListSuccess, newscontentListFailure } = newscontentSlice.actions;
export default newscontentSlice.reducer;
