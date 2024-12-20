import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    articleTypedData: [],
    loading: false,
    error: null,
};
const articleTypeSlice = createSlice({
    name: 'articleType',
    initialState,
    reducers: {
        articleTypeListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        articleTypeListSuccess: (state, action) => {
            state.loading = false;
            state.articleTypedData = action.payload;
        },
        articleTypeListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { articleTypeListRequest, articleTypeListSuccess, articleTypeListFailure } = articleTypeSlice.actions;
export default articleTypeSlice.reducer;
