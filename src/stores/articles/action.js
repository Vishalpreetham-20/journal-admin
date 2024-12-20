import { articleListRequest, articleListSuccess, articleListFailure } from './articleReducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const articleList = (page, limit, search, journalUUID) => async (dispatch, getState) => {
    dispatch(articleListRequest());
    try {
        // Call your login API here
        const response = await fetch(`${API_BASE_URL}/admin/ArticleList?page=${page - 1}&limit=${limit}&journal_uuid=${journalUUID}&search=${search}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'authorization': `Bearer ${accessToken}`
            }
        });
        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(JSON.parse(errorMessage).message);
        }
        const data = await response.json();
        dispatch(articleListSuccess(data?.data));
        // toastSuccess(data?.message)
    }
    catch (error) {
        toastFailed(error.message);
        dispatch(articleListFailure(error.message));
    }
};
