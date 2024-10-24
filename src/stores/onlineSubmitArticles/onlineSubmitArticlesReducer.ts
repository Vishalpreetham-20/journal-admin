import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OnlineSubmitArticleState {
  onlineSubmitArticleData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: OnlineSubmitArticleState = {
    onlineSubmitArticleData: [],
                                loading: false,
                                error: null,
                            };



const onlinesubmitArticleSlice = createSlice({
  name: 'onlinesubmitarticle',
  initialState,
  reducers: {
    onlineSubmitArticleListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    onlineSubmitArticleListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.onlineSubmitArticleData = action.payload;
    },
    onlineSubmitArticleListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { onlineSubmitArticleListRequest, onlineSubmitArticleListSuccess, onlineSubmitArticleListFailure } = onlinesubmitArticleSlice.actions;
export default onlinesubmitArticleSlice.reducer;