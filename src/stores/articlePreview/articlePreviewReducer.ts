import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ArticlePreviewState {
  articlePreviewData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: ArticlePreviewState = {
                                articlePreviewData: [],
                                loading: false,
                                error: null,
                            };



const articlePreviewSlice = createSlice({
  name: 'articlePreview',
  initialState,
  reducers: {
    articlePreviewListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    articlePreviewListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.articlePreviewData = action.payload;
    },
    articlePreviewListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { articlePreviewListRequest, articlePreviewListSuccess, articlePreviewListFailure } = articlePreviewSlice.actions;
export default articlePreviewSlice.reducer;