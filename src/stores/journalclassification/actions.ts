import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { journalClassificationListRequest, journalClassificationListSuccess, journalClassificationListFailure } from './journalsClassificationReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
import api from '@/services/api';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const journalClassificationList = (
  page: number,
  limit: number,
  search : string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(journalClassificationListRequest());
  try {
    // Call your login API here
    // const response = await fetch(`${API_BASE_URL}/admin/journalClassificationList?page=${page-1}&limit=${limit}&search=${search}`, {
    //   method: 'GET',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'authorization' : `Bearer ${accessToken}`
    //   }
    // });
    // if (!response.ok) {
    //   const errorMessage = await response.text();
    //   throw new Error(JSON.parse(errorMessage).message);
    // }
    // const data = await response.json();
    // dispatch(journalClassificationListSuccess(data?.data));
    // toastSuccess(data?.message)
    const response = await api.get(
      `/admin/journalClassificationList?page=${page - 1}&limit=${limit}&search=${search}`
    );
    dispatch(journalClassificationListSuccess(response.data?.data));
    toastSuccess(response.data?.message);
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(journalClassificationListFailure(error.message));
  }
};


