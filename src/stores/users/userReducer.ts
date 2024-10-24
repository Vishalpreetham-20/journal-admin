import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  userData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: UserState = {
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
    userListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.userData = action.payload;
    },
    userListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { userListRequest, userListSuccess, userListFailure } = userSlice.actions;
export default userSlice.reducer;