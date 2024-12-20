import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    pageMenuData: [],
    loading: false,
    error: null,
};
const PageMenuSlice = createSlice({
    name: 'pagemenu',
    initialState,
    reducers: {
        pageMenuListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        pageMenuListSuccess: (state, action) => {
            state.loading = false;
            state.pageMenuData = action.payload;
        },
        pageMenuListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { pageMenuListRequest, pageMenuListSuccess, pageMenuListFailure } = PageMenuSlice.actions;
export default PageMenuSlice.reducer;
