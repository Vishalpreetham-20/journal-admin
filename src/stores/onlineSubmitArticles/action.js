import { onlineSubmitArticleListRequest, onlineSubmitArticleListSuccess, onlineSubmitArticleListFailure } from './onlineSubmitArticlesReducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const onlineSubmitArticleList = (page, limit, search) => async (dispatch, getState) => {
    dispatch(onlineSubmitArticleListRequest());
    try {
        // Call your login API here
        const response = await fetch(`${API_BASE_URL}/admin/submitArticleManuScriptList?page=${page - 1}&limit=${limit}&search=${search}`, {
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
        dispatch(onlineSubmitArticleListSuccess(data?.data));
    }
    catch (error) {
        toastFailed(error.message);
        dispatch(onlineSubmitArticleListFailure(error.message));
    }
};
