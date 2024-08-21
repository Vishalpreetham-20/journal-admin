import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ArticleVolumeissueState {
  articleVolumeissueData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: ArticleVolumeissueState = {
                                articleVolumeissueData: [],
                                loading: false,
                                error: null,
                            };



const articleVolumeIssueSlice = createSlice({
  name: 'articleVolumeIssue',
  initialState,
  reducers: {
    articleVolumeIssueListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    articleVolumeIssueListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.articleVolumeissueData = action.payload;
    },
    articleVolumeIssueListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { articleVolumeIssueListRequest, articleVolumeIssueListSuccess, articleVolumeIssueListFailure } = articleVolumeIssueSlice.actions;
export default articleVolumeIssueSlice.reducer;