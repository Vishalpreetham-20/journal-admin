import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    onlineSubmitArticleData: [],
    loading: false,
    error: null,
};
const onlinesubmitArticleSlice = createSlice({
    name: 'onlinesubmitarticle',
    initialState,
    reducers: {
        onlineSubmitArticleListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        onlineSubmitArticleListSuccess: (state, action) => {
            state.loading = false;
            state.onlineSubmitArticleData = action.payload;
        },
        onlineSubmitArticleListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { onlineSubmitArticleListRequest, onlineSubmitArticleListSuccess, onlineSubmitArticleListFailure } = onlinesubmitArticleSlice.actions;
export default onlinesubmitArticleSlice.reducer;
