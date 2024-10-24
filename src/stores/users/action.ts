import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { userListRequest, userListSuccess, userListFailure } from './userReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const userList = (
  page: number,
  limit: number,
  search : string,
  userType : string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(userListRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/admin/userList?page=${page-1}&limit=${limit}&user_type=${userType}&search=${search}`, {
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
    dispatch(userListSuccess(data?.data));
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(userListFailure(error.message));
  }
};


