import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ArticlePressArchiveState {
  articlePressArchiveData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: ArticlePressArchiveState = {
                                articlePressArchiveData: [],
                                loading: false,
                                error: null,
                            };



const articlePressArchiveSlice = createSlice({
  name: 'articlePressArchive',
  initialState,
  reducers: {
    articlePressArchiveListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    articlePressArchiveListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.articlePressArchiveData = action.payload;
    },
    articlePressArchiveListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { articlePressArchiveListRequest, articlePressArchiveListSuccess, articlePressArchiveListFailure } = articlePressArchiveSlice.actions;
export default articlePressArchiveSlice.reducer;