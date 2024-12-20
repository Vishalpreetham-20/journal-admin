import { journalListRequest, journalListSuccess, journalListFailure } from './journalReducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const journalList = (page, limit, search, classification_uuid) => async (dispatch, getState) => {
    dispatch(journalListRequest());
    try {
        // Call your login API here
        const response = await fetch(`${API_BASE_URL}/admin/journalList?page=${page - 1}&limit=${limit}&search=${search}&classification_uuid=${classification_uuid}`, {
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
        dispatch(journalListSuccess(data?.data));
        // toastSuccess(data?.message)
    }
    catch (error) {
        toastFailed(error.message);
        dispatch(journalListFailure(error.message));
    }
};
