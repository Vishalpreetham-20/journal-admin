import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { advertisementBannerListRequest, advertisementBannerListSuccess, advertisementBannerListFailure } from './advertisementBannerreducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const advertisementBannerList = (
  page: number,
  limit: number,
  search : string,
  journalUUID : string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(advertisementBannerListRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/admin/AdvertisementBannerList?page=${page-1}&limit=${limit}&journal_uuid=${journalUUID}&search=${search}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'authorization' : `Bearer ${accessToken}`
      }
    });
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(JSON.parse(errorMessage).message);
    }
    const data = await response.json();
    dispatch(advertisementBannerListSuccess(data?.data));
    // toastSuccess(data?.message)
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(advertisementBannerListFailure(error.message));
  }
};


