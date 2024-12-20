import { newscontentListRequest, newscontentListSuccess, newscontentListFailure } from './newscontentreducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const newscontentList = (page, limit, search, role) => async (dispatch, getState) => {
    dispatch(newscontentListRequest());
    try {
        // Call your login API here
        const routeName = (role === "admin") ? "newsContentListAdmin" : "newsContentListReporter";
        const response = await fetch(`${API_BASE_URL}/${routeName}?page=${page - 1}&limit=${limit}&search=${search}`, {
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
        dispatch(newscontentListSuccess(data?.data));
        // toastSuccess(data?.message)
    }
    catch (error) {
        toastFailed(error.message);
        dispatch(newscontentListFailure(error.message));
    }
};
