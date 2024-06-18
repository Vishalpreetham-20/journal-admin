import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface EditorialBoardState {
  editorialBoardData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: EditorialBoardState = {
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
    editorialboardListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.editorialBoardData = action.payload;
    },
    editorialboardListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { editorialboardListRequest, editorialboardListSuccess, editorialboardListFailure } = editorialBoardSlice.actions;
export default editorialBoardSlice.reducer;