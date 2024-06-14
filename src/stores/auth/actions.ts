import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { loginRequest, loginSuccess, loginFailure } from './authReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

export const loginUser = (
  username: string,
  password: string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(loginRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ username, password }),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(JSON.parse(errorMessage).message);
    }
    const data = await response.json();
    dispatch(loginSuccess(data?.data));
    toastSuccess(data?.message)
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(loginFailure(error.message));
  }
};
