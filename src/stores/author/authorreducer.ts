import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthorState {
  authorData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: AuthorState = {
                                authorData: [],
                                loading: false,
                                error: null,
                            };



const authorSlice = createSlice({
  name: 'author',
  initialState,
  reducers: {
    authorListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    authorListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.authorData = action.payload;
    },
    authorListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { authorListRequest, authorListSuccess, authorListFailure } = authorSlice.actions;
export default authorSlice.reducer;