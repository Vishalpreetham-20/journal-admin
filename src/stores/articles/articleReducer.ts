import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ArticleState {
  articleData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: ArticleState = {
                                articleData: [],
                                loading: false,
                                error: null,
                            };



const articleSlice = createSlice({
  name: 'article',
  initialState,
  reducers: {
    articleListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    articleListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.articleData = action.payload;
    },
    articleListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { articleListRequest, articleListSuccess, articleListFailure } = articleSlice.actions;
export default articleSlice.reducer;