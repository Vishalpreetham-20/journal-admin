import { AppDispatch, RootState } from '../store';
import { Action, ThunkAction } from '@reduxjs/toolkit';
import { authorListRequest, authorListSuccess, authorListFailure } from './authorreducer';
import { toastSuccess, toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

// 
export const authorList = (
  page: number,
  limit: number,
  search: string,
  article_uuid: string,
  journal_uuid: string
): AppThunk<void> => async (dispatch) => {
  dispatch(authorListRequest());

  try {
    const response = await fetch(
      `${API_BASE_URL}/admin/AuthorList?page=${page - 1}&limit=${limit}&search=${search}&article_uuid=${article_uuid}&journal_uuid=${journal_uuid}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
        },
      }
    );

    const responseText = await response.text();
    console.log("Raw API Response:", responseText);

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem("accessToken");
        window.location.href = "/login";
      }
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    if (!responseText) {
      throw new Error("Empty response from server");
    }

    const data = JSON.parse(responseText);
    console.log("Parsed API Response:", data);

    dispatch(authorListSuccess(data?.data));
  } catch (error: any) {
    console.error("Error in authorList:", error.message);
    toastFailed(error.message);
    dispatch(authorListFailure(error.message));
  }
};
