import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { authorListRequest, authorListSuccess, authorListFailure } from './authorreducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const authorList = (
  page: number,
  limit: number,
  search : string,
  article_uuid : string,
  journal_uuid : string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(authorListRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/admin/AuthorList?page=${page-1}&limit=${limit}&search=${search}&article_uuid=${article_uuid}&journal_uuid=${journal_uuid}`, {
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
    dispatch(authorListSuccess(data?.data));
    // toastSuccess(data?.message)
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(authorListFailure(error.message));
  }
};


