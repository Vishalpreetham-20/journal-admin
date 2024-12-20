import { articlePreviewListRequest, articlePreviewListSuccess, articlePreviewListFailure } from './articlePreviewReducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const articlePreviewList = (search, journalUUID) => async (dispatch, getState) => {
    dispatch(articlePreviewListRequest());
    try {
        // Call your login API here
        const response = await fetch(`${API_BASE_URL}/admin/perviewlist?journal_uuid=${journalUUID}&search=${search}`, {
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
        dispatch(articlePreviewListSuccess(data?.data));
        // toastSuccess(data?.message)
    }
    catch (error) {
        toastFailed(error.message);
        dispatch(articlePreviewListFailure(error.message));
    }
};
