import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { subcategoryListRequest, subcategoryListSuccess, subcategoryListFailure } from './subcategoryreducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const subcategoryList = (
  page: number,
  limit: number,
  search : string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(subcategoryListRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/subcategoryList?page=${page-1}&limit=${limit}&search=${search}`, {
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
    dispatch(subcategoryListSuccess(data?.data));
    // toastSuccess(data?.message)
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(subcategoryListFailure(error.message));
  }
};


