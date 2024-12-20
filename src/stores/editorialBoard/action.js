import { editorialboardListRequest, editorialboardListSuccess, editorialboardListFailure } from './editorialBoardReducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const editorialboardList = (page, limit, search) => async (dispatch, getState) => {
    dispatch(editorialboardListRequest());
    try {
        // Call your login API here
        const response = await fetch(`${API_BASE_URL}/admin/editorialBoardList?page=${page - 1}&limit=${limit}&search=${search}`, {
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
        dispatch(editorialboardListSuccess(data?.data));
        // toastSuccess(data?.message)
    }
    catch (error) {
        toastFailed(error.message);
        dispatch(editorialboardListFailure(error.message));
    }
};
