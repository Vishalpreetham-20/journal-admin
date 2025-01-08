import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { transactionListRequest, transactionListSuccess, transactionListFailure } from './transactionsReducer';
import { toastSuccess, toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
import api from '@/services/api';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const transactionList = (
  page: number,
  limit: number,
  search: string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(transactionListRequest());
  try {
    const response = await api.get(
      `/admin/paymentList?page=${page - 1}&limit=${limit}&search=${search}`
    );
    dispatch(transactionListSuccess(response.data?.data));
    toastSuccess(response.data?.message);
  } catch (error: any) {
    toastFailed(error.message)
    dispatch(transactionListFailure(error.message));
  }
};


