import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import Button from "@/components/Base/Button";
import API_BASE_URL from "@/stores/constant";
import { toastFailed } from "@/stores/services/toats";
function Main() {
    const [dashboardData, setDashboardData] = useState({
        no_of_editors: 0,
        no_of_issue_in_journals: 0,
        no_of_article_in_journals: 0
    });
    useEffect(() => {
        const journalDashboardDataGet = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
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
                setDashboardData(data.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        journalDashboardDataGet();
    }, []);
    return (_jsx("div", { className: "px-5 pt-5 mt-5 intro-y box", style: { height: "70vh" }, children: _jsxs("div", { style: { padding: "1em" }, children: [_jsx("h1", { style: { fontSize: "2em", fontWeight: "bold" }, children: "Welcome to Journal Of Admin Portal" }), _jsxs("div", { className: "flex items-center mt-5", children: [_jsx("h1", { className: "mr-4", children: "Journal Website" }), _jsx("a", { href: "https://journals.scienstechnologies.com/", target: "_blank", children: _jsx(Button, { variant: "primary", children: "Click here" }) })] }), _jsxs("div", { className: "flex items-center mt-5", children: [_jsx("h1", { className: "mr-4", children: "No of Editors\u00A0\u00A0:" }), _jsx("b", { children: dashboardData.no_of_editors })] }), _jsxs("div", { className: "flex items-center mt-5", children: [_jsx("h1", { className: "mr-4", children: "No of Issues in Journal\u00A0\u00A0:" }), _jsx("b", { children: dashboardData.no_of_issue_in_journals })] }), _jsxs("div", { className: "flex items-center mt-5", children: [_jsx("h1", { className: "mr-4", children: "Total No Of articales in Journal\u00A0\u00A0:" }), _jsx("b", { children: dashboardData.no_of_article_in_journals })] })] }) }));
}
export default Main;
