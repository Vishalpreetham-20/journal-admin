import { createSlice } from '@reduxjs/toolkit';
let initialState = {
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
        advertisementBannerListSuccess: (state, action) => {
            state.loading = false;
            state.advertisementBannerData = action.payload;
        },
        advertisementBannerListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { advertisementBannerListRequest, advertisementBannerListSuccess, advertisementBannerListFailure } = advertisementBannerSlice.actions;
export default advertisementBannerSlice.reducer;
