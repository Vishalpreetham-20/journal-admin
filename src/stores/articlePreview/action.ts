import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { articlePreviewListRequest, articlePreviewListSuccess, articlePreviewListFailure } from './articlePreviewReducer';
import { toastSuccess,toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

export const articlePreviewList = (
  search : string,
  journalUUID : any,
  signal?: AbortSignal,
  page: number = 0,
  limit: number = 10
): AppThunk<void> => async (dispatch, getState) => {
  dispatch(articlePreviewListRequest());
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    // Call your login API here
    const url = `${API_BASE_URL}/admin/perviewlist?journal_uuid=${journalUUID}&search=${encodeURIComponent(search)}&page=${page}&limit=${limit}`;
    const response = await fetch(url , {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'authorization' : `Bearer ${accessToken}`
      },
      signal // Add abort signal for request cancellation
    });
    
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(JSON.parse(errorMessage).message);
    }
    const data = await response.json();

    // Simple caching
    const cacheKey = `article-preview-${journalUUID}-${search}-p${page}-l${limit}`;
    localStorage.setItem(cacheKey, JSON.stringify(data?.data));
    localStorage.setItem(`${cacheKey}-timestamp`, Date.now().toString());

    dispatch(articlePreviewListSuccess(data));
    // toastSuccess(data?.message)
  } catch (error:any) {
    // Don't show error toast for aborted requests
    const message: string = error?.message || '';
    if (error.name !== 'AbortError' && !/aborted/i.test(message)) {
      toastFailed(error.message);
      dispatch(articlePreviewListFailure(error.message));
    }
  }
};


