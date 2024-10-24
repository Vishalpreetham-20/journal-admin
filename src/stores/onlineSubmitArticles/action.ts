import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { onlineSubmitArticleListRequest, onlineSubmitArticleListSuccess, onlineSubmitArticleListFailure } from './onlineSubmitArticlesReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const onlineSubmitArticleList = (
  page: number,
  limit: number,
  search : string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(onlineSubmitArticleListRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/admin/submitArticleManuScriptList?page=${page-1}&limit=${limit}&search=${search}`, {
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
    dispatch(onlineSubmitArticleListSuccess(data?.data));
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(onlineSubmitArticleListFailure(error.message));
  }
};


