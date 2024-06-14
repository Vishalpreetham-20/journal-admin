import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NewsContentState {
  newscontentData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: NewsContentState = {
                                    newscontentData: [],
                                    loading: false,
                                    error: null,
                                  };



const newscontentSlice = createSlice({
  name: 'newscontent',
  initialState,
  reducers: {
    newscontentListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    newscontentListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.newscontentData = action.payload;
    },
    newscontentListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { newscontentListRequest, newscontentListSuccess, newscontentListFailure } = newscontentSlice.actions;
export default newscontentSlice.reducer;