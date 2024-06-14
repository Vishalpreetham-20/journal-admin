import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { dashboardRequest, dashboardSuccess, dashboardFailure } from './dashboardReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const dashboard = (role: string): AppThunk<Promise<void>> => async (dispatch) => {
  dispatch(dashboardRequest());
  try {
    // Call your login API here
    const routeName = (role==="admin")?"dashboard" : "reporterDashboard";
    const response = await fetch(`${API_BASE_URL}/${routeName}`, {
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
    dispatch(dashboardSuccess(data?.data));
    // toastSuccess(data?.message)
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(dashboardFailure(error.message));
  }
};
