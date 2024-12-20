import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    editorialBoardData: [],
    loading: false,
    error: null,
};
const editorialBoardSlice = createSlice({
    name: 'editorialboard',
    initialState,
    reducers: {
        editorialboardListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        editorialboardListSuccess: (state, action) => {
            state.loading = false;
            state.editorialBoardData = action.payload;
        },
        editorialboardListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { editorialboardListRequest, editorialboardListSuccess, editorialboardListFailure } = editorialBoardSlice.actions;
export default editorialBoardSlice.reducer;
