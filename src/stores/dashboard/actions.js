import { dashboardRequest, dashboardSuccess, dashboardFailure } from './dashboardReducer';
import { toastFailed } from '../services/toats';
import API_BASE_URL from '../constant';
const accessToken = localStorage.getItem('accessToken');
export const dashboard = (role) => async (dispatch) => {
    dispatch(dashboardRequest());
    try {
        // Call your login API here
        const routeName = (role === "admin") ? "dashboard" : "reporterDashboard";
        const response = await fetch(`${API_BASE_URL}/${routeName}`, {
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
        dispatch(dashboardSuccess(data?.data));
        // toastSuccess(data?.message)
    }
    catch (error) {
        toastFailed(error.message);
        dispatch(dashboardFailure(error.message));
    }
};
