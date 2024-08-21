import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface YearwisePublishedArticleState {
  yearwisePublishedArticleData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: YearwisePublishedArticleState = {
                                yearwisePublishedArticleData: [],
                                loading: false,
                                error: null,
                            };



const yearwisePublishedArticleSlice = createSlice({
  name: 'yearwisePublishedArticle',
  initialState,
  reducers: {
    yearwisePublishedArticleListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    yearwisePublishedArticleListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.yearwisePublishedArticleData = action.payload;
    },
    yearwisePublishedArticleListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { yearwisePublishedArticleListRequest, yearwisePublishedArticleListSuccess, yearwisePublishedArticleListFailure } = yearwisePublishedArticleSlice.actions;
export default yearwisePublishedArticleSlice.reducer;