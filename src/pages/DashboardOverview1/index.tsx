import _ from "lodash";
import clsx from "clsx";
import { useRef, useState, useEffect } from "react";
import TinySlider, { TinySliderElement } from "@/components/Base/TinySlider";
import Button from "@/components/Base/Button";
import API_BASE_URL from "@/stores/constant";
import { toastFailed } from "@/stores/services/toats";
import { REACT_APP_URL } from "@/stores/constant";


interface dashbaord{
  no_of_editors : number,
  no_of_issue_in_journals : number,
  no_of_article_in_journals : number
}

function Main() {

  const [dashboardData, setDashboardData] = useState({
                                                  no_of_editors:0,
                                                  no_of_issue_in_journals : 0,
                                                  no_of_article_in_journals : 0
                                                });
  useEffect(()=>{
          const journalDashboardDataGet = async()=>{
                  try{
                      const accessToken = localStorage.getItem('accessToken');
                      const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
                                              method: 'GET',
                                              headers: {
                                                        'Content-Type': 'application/json',
                                                        'authorization' : `Bearer ${accessToken}`
                                                      }
                                              });
                      if (!response.ok) {
                          const errorMessage = await response.text();
                          throw new Error(JSON.parse(errorMessage).message);
                      }
                      const data = await response.json();
                      setDashboardData(data.data);
                    } catch (error:any) {
                        toastFailed(error.message)
                    }
                  }
                  journalDashboardDataGet()
      },[])

  return (
    <div className="px-5 pt-5 mt-5 intro-y box" style={{height:"70vh"}}>
      <div style={{padding:"1em"}}>
       <h1 style={{ fontSize: "2em", fontWeight: "bold" }}>Welcome to Journal Of Admin Portal</h1>
       <div className="flex items-center mt-5">
          <h1 className="mr-4">Journal Website</h1>
          <a  href={REACT_APP_URL} target="_blank">
          
            <Button variant="primary">Click here</Button>
          </a>
       </div>
       <div className="flex items-center mt-5">
          <h1 className="mr-4">No of Editors&nbsp;&nbsp;:</h1>
          <b>{dashboardData.no_of_editors}</b>
       </div>
       <div className="flex items-center mt-5">
          <h1 className="mr-4">No of Issues in Journal&nbsp;&nbsp;:</h1>
          <b>{dashboardData.no_of_issue_in_journals}</b>
       </div>
       <div className="flex items-center mt-5">
          <h1 className="mr-4">Total No Of articales in Journal&nbsp;&nbsp;:</h1>
          <b>{dashboardData.no_of_article_in_journals}</b>
       </div>
      </div>
    </div>
    
  );
}

export default Main;
