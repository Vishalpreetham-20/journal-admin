import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { articlePressArchiveListRequest, articlePressArchiveListSuccess, articlePressArchiveListFailure } from './articleInPressAndArchiveReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const accessToken = localStorage.getItem('accessToken');
export const articlePressArchiveList = (
  page: number,
  limit: number,
  search : string,
  journalUUID : string,
  articleType : string,
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(articlePressArchiveListRequest());
  try {
    // Call your login API here
    const response = await fetch(`${API_BASE_URL}/admin/listOfArticleinPressAndArchive?page=${page-1}&limit=${limit}&journal_uuid=${journalUUID}&search=${search}&article_type=${articleType}`, {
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
    dispatch(articlePressArchiveListSuccess(data?.data));
    // toastSuccess(data?.message)
  } catch (error:any) {
    toastFailed(error.message)
    dispatch(articlePressArchiveListFailure(error.message));
  }
};


