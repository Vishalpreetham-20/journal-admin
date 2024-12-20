import { createSlice } from '@reduxjs/toolkit';
let initialState = {
    userData: [],
    loading: false,
    error: null,
};
const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        userListRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        userListSuccess: (state, action) => {
            state.loading = false;
            state.userData = action.payload;
        },
        userListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { userListRequest, userListSuccess, userListFailure } = userSlice.actions;
export default userSlice.reducer;
