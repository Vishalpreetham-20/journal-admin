import { allpageListRequest, allpageListSuccess, allpageListFailure } from './allpagereducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const allpageList = (page, limit, search) => async (dispatch, getState) => {
    dispatch(allpageListRequest());
    try {
        // Call your login API here
        const response = await fetch(`${API_BASE_URL}/admin/allPageList?page=${page - 1}&limit=${limit}&search=${search}`, {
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
        dispatch(allpageListSuccess(data?.data));
        // toastSuccess(data?.message)
    }
    catch (error) {
        toastFailed(error.message);
        dispatch(allpageListFailure(error.message));
    }
};
