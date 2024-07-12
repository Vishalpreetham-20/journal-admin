import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { journalListRequest, journalListSuccess, journalListFailure } from './journalReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const  journalList = (
  page: number,
  limit: number,
  search : string,
  classification_uuid : string,
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(journalListRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/admin/journalList?page=${page-1}&limit=${limit}&search=${search}&classification_uuid=${classification_uuid}`, {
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
    dispatch(journalListSuccess(data?.data));
    // toastSuccess(data?.message)
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(journalListFailure(error.message));
  }
};
