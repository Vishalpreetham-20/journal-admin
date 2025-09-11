import { articlePreviewListRequest, articlePreviewListSuccess, articlePreviewListFailure } from './articlePreviewReducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const articlePreviewList = (search, journalUUID, signal, page = 0, limit = 10) => async (dispatch, getState) => {
    dispatch(articlePreviewListRequest());
    try {
        // Call your login API here
        const response = await fetch(`${API_BASE_URL}/admin/perviewlist?journal_uuid=${journalUUID}&search=${encodeURIComponent(search)}&page=${page}&limit=${limit}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'authorization': `Bearer ${accessToken}`
            },
            signal
        });
        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(JSON.parse(errorMessage).message);
        }
        const data = await response.json();
        dispatch(articlePreviewListSuccess(data));
        // toastSuccess(data?.message)
    }
    catch (error) {
        if (error && error.name === 'AbortError') {
            return;
        }
        const msg = (error && error.message) || '';
        if (/aborted/i.test(msg)) {
            return;
        }
        toastFailed(msg);
        dispatch(articlePreviewListFailure(msg));
    }
};
