import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import Lucide from "@/components/Base/Lucide";
import LineChartNew from "@/components/LineChartNew";
import { useDispatch, useSelector } from 'react-redux';
import { dashboard } from "@/stores/dashboard/actions";
function Main() {
    const dispatch = useDispatch();
    const dashboardDataList = useSelector((state) => (state.dashboard?.dashboardData != undefined) ? state.dashboard?.dashboardData : {});
    const [daysLabel, setDaysLabel] = useState((dashboardDataList?.day_chart_data?.label) ? dashboardDataList?.day_chart_data?.label : []);
    const [daysValue, setDaysValue] = useState((dashboardDataList?.day_chart_data?.value) ? dashboardDataList?.day_chart_data?.value : []);
    const [monthLabel, setMonthLabel] = useState((dashboardDataList?.month_chart_data?.label) ? dashboardDataList?.month_chart_data?.label : []);
    const [monthValue, setMonthValue] = useState((dashboardDataList?.month_chart_data?.value) ? dashboardDataList?.month_chart_data?.value : []);
    const role = useSelector((state) => state.auth.login_user?.user.role);
    useEffect(() => {
        dispatch(dashboard(role));
    }, []);
    useEffect(() => {
        setDaysLabel(dashboardDataList?.day_chart_data?.label || []);
        setDaysValue(dashboardDataList?.day_chart_data?.value || []);
        setMonthLabel(dashboardDataList?.month_chart_data?.label || []);
        setMonthValue(dashboardDataList?.month_chart_data?.value || []);
    }, [dashboardDataList]);
    return (_jsx("div", { className: "grid grid-cols-12 gap-6", children: _jsx("div", { className: "col-span-12 2xl:col-span-9", children: _jsxs("div", { className: "grid grid-cols-12 gap-6", children: [_jsx("div", { className: "col-span-12 mt-8", children: _jsxs("div", { className: "flex items-center h-10 intro-y", children: [_jsx("h2", { className: "mr-5 text-lg font-medium truncate", children: "Dashboard" }), _jsxs("a", { href: "", className: "flex items-center ml-auto text-primary", children: [_jsx(Lucide, { icon: "RefreshCcw", className: "w-4 h-4 mr-3" }), " Reload Data"] })] }) }), _jsx("div", { className: "col-span-12  sm:col-span-12 lg:col-span-6", children: _jsx("div", { className: "p-5 mt-5 intro-y box", children: _jsx("div", { className: "mt-3", children: _jsx(LineChartNew, { data: daysValue, labels: daysLabel, header: "Last Week News" }) }) }) }), _jsx("div", { className: "col-span-12 sm:col-span-12 lg:col-span-6", children: _jsx("div", { className: "p-5 mt-5 intro-y box", children: _jsx("div", { className: "mt-3", children: _jsx(LineChartNew, { data: monthValue, labels: monthLabel, header: "Last 12 Month News" }) }) }) })] }) }) }));
}
export default Main;
