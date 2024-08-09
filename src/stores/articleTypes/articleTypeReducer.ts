import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ArticleTypeState {
  articleTypedData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: ArticleTypeState = {
                                articleTypedData: [],
                                loading: false,
                                error: null,
                            };



const articleTypeSlice = createSlice({
  name: 'articleType',
  initialState,
  reducers: {
    articleTypeListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    articleTypeListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.articleTypedData = action.payload;
    },
    articleTypeListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { articleTypeListRequest, articleTypeListSuccess, articleTypeListFailure } = articleTypeSlice.actions;
export default articleTypeSlice.reducer;