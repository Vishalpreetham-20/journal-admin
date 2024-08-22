import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AdvertisementBannerState {
  advertisementBannerData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: AdvertisementBannerState = {
                                advertisementBannerData: [],
                                loading: false,
                                error: null,
                            };



const advertisementBannerSlice = createSlice({
  name: 'AdvertisementBanner',
  initialState,
  reducers: {
    advertisementBannerListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    advertisementBannerListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.advertisementBannerData = action.payload;
    },
    advertisementBannerListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { advertisementBannerListRequest, advertisementBannerListSuccess, advertisementBannerListFailure } = advertisementBannerSlice.actions;
export default advertisementBannerSlice.reducer;