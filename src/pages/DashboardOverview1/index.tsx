import _ from "lodash";
import clsx from "clsx";
import { useRef, useState, useEffect } from "react";
import TinySlider, { TinySliderElement } from "@/components/Base/TinySlider";
import Lucide from "@/components/Base/Lucide";
import ReportDonutChart from "@/components/ReportDonutChart";
import ReportPieChart from "@/components/ReportPieChart";
import LineChartNew from "@/components/LineChartNew";
import { useDispatch,useSelector } from 'react-redux';
import { ThunkDispatch } from "@reduxjs/toolkit";
import { dashboard } from "@/stores/dashboard/actions";
import { RootState } from "@/stores/store";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";

interface DashboardData{
  card: any,
  day_chart_data: any,
  month_chart_data: any
}

function Main() {
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const dashboardDataList: DashboardData =  useSelector((state: RootState) =>(state.dashboard?.dashboardData!=undefined)?state.dashboard?.dashboardData:{});
 
  const [daysLabel, setDaysLabel] = useState((dashboardDataList?.day_chart_data?.label)?dashboardDataList?.day_chart_data?.label:[]);
  const [daysValue, setDaysValue] = useState((dashboardDataList?.day_chart_data?.value)?dashboardDataList?.day_chart_data?.value:[]);
  const [monthLabel, setMonthLabel] = useState((dashboardDataList?.month_chart_data?.label)?dashboardDataList?.month_chart_data?.label:[]);
  const [monthValue, setMonthValue] = useState((dashboardDataList?.month_chart_data?.value)?dashboardDataList?.month_chart_data?.value:[]);
  const [category, setCategory] = useState((dashboardDataList?.card?.category)?dashboardDataList?.card?.category:0);
  const [reporter, setReporter] = useState((dashboardDataList?.card?.reporter)?dashboardDataList?.card?.reporter:0);
  const [consumer, setConsumer] = useState((dashboardDataList?.card?.consumer)?dashboardDataList?.card?.consumer:0);
  const [news, setNews] = useState((dashboardDataList?.card?.news)?dashboardDataList?.card?.news:0); 
  const data = [12, 19, 3, 5, 2, 3];
  const labels = ['January', 'February', 'March', 'April', 'May', 'June'];
  const role = useSelector((state: RootState) => state.auth.login_user?.user.role)

  useEffect(()=>{
    // dispatch(dashboard(role))

  },[])

  useEffect(() => {
    setDaysLabel(dashboardDataList?.day_chart_data?.label || []);
    setDaysValue(dashboardDataList?.day_chart_data?.value || []);
    setMonthLabel(dashboardDataList?.month_chart_data?.label || []);
    setMonthValue(dashboardDataList?.month_chart_data?.value || []);
    setCategory(dashboardDataList?.card?.category || 0);
    setReporter(dashboardDataList?.card?.reporter || 0);
    setConsumer(dashboardDataList?.card?.consumer || 0);
    setNews(dashboardDataList?.card?.news || 0);
  }, [dashboardDataList]);

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 2xl:col-span-9">
        <div className="grid grid-cols-12 gap-6">
          {/* BEGIN: General Report */}
          <div className="col-span-12 mt-8">
            <div className="flex items-center h-10 intro-y">
              <h2 className="mr-5 text-lg font-medium truncate">
              Dashboard
              </h2>
              <a href="" className="flex items-center ml-auto text-primary">
                <Lucide icon="RefreshCcw" className="w-4 h-4 mr-3" /> Reload
                Data
              </a>
            </div>
            <div className="grid grid-cols-12 gap-6 mt-5">
              <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                <div
                  className={clsx([
                    "relative zoom-in",
                    "before:box before:absolute before:inset-x-3 before:mt-3 before:h-full before:bg-slate-50 before:content-['']",
                  ])}
                >
                  <div className="p-5 box">
                    <div className="flex">
                      <Lucide
                        icon="User"
                        className="w-[28px] h-[28px] text-primary"
                      />
                      
                    </div>
                    <div className="mt-6 text-3xl font-medium leading-8">
                      0
                    </div>
                    <div className="mt-1 text-base text-slate-500">
                      Journals
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                <div
                  className={clsx([
                    "relative zoom-in",
                    "before:box before:absolute before:inset-x-3 before:mt-3 before:h-full before:bg-slate-50 before:content-['']",
                  ])}
                >
                  <div className="p-5 box">
                    <div className="flex">
                      <Lucide
                        icon="User"
                        className="w-[28px] h-[28px] text-pending"
                      />
                    </div>
                    <div className="mt-6 text-3xl font-medium leading-8">
                      {reporter}
                    </div>
                    <div className="mt-1 text-base text-slate-500">
                      Reporter
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                <div
                  className={clsx([
                    "relative zoom-in",
                    "before:box before:absolute before:inset-x-3 before:mt-3 before:h-full before:bg-slate-50 before:content-['']",
                  ])}
                >
                  <div className="p-5 box">
                    <div className="flex">
                      <Lucide
                        icon="Monitor"
                        className="w-[28px] h-[28px] text-warning"
                      />
                      
                    </div>
                    <div className="mt-6 text-3xl font-medium leading-8">
                      {category}
                    </div>
                    <div className="mt-1 text-base text-slate-500">
                      Categories
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6 xl:col-span-3 intro-y">
                <div
                  className={clsx([
                    "relative zoom-in",
                    "before:box before:absolute before:inset-x-3 before:mt-3 before:h-full before:bg-slate-50 before:content-['']",
                  ])}
                >
                  <div className="p-5 box">
                    <div className="flex">
                      <Lucide
                        icon="Monitor"
                        className="w-[28px] h-[28px] text-success"
                      />
                     
                    </div>
                    <div className="mt-6 text-3xl font-medium leading-8">
                      {news}
                    </div>
                    <div className="mt-1 text-base text-slate-500">
                      Total News 
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
          {/* END: General Report */}
          {/* BEGIN: Sales Report */}
          
          {/* END: Sales Report */}
          {/* BEGIN: Weekly Top Seller */}
          {/* <div className="col-span-12  sm:col-span-12 lg:col-span-6">
  
            <div className="p-5 mt-5 intro-y box">
              <div className="mt-3">
              <LineChartNew data={daysValue} labels={daysLabel} header={"Last Week News" }/>
              </div>
         
            </div>
          </div> */}
          {/* END: Weekly Top Seller */}
          {/* BEGIN: Sales Report */}
          {/* <div className="col-span-12 sm:col-span-12 lg:col-span-6">
            
            <div className="p-5 mt-5 intro-y box">
              <div className="mt-3">
              <LineChartNew data={monthValue} labels={monthLabel} header={"Last 12 Month News" }/>
              </div>
            
            </div>
          </div> */}
          {/* END: Sales Report */}
          
        </div>
      </div>
    </div>
  );
}

export default Main;
