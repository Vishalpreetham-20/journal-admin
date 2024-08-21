import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { yearwisePublishedArticleListRequest, yearwisePublishedArticleListSuccess, yearwisePublishedArticleListFailure } from './yearwisePublishedArticleReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const yearwisePublishedArticleList = (
  page: number,
  limit: number,
  search : string,
  journalUUID : string
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(yearwisePublishedArticleListRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/admin/yearwisepublishedarticlecountList?page=${page-1}&limit=${limit}&journal_uuid=${journalUUID}&search=${search}`, {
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
    dispatch(yearwisePublishedArticleListSuccess(data?.data));
    // toastSuccess(data?.message)
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(yearwisePublishedArticleListFailure(error.message));
  }
};


