import _ from "lodash";
import clsx from "clsx";
import { useRef, useState, useEffect } from "react";
import TinySlider, { TinySliderElement } from "@/components/Base/TinySlider";
import Button from "@/components/Base/Button";

function Main() {

  return (
    <div className="px-5 pt-5 mt-5 intro-y box" style={{height:"70vh"}}>
      <div style={{padding:"1em"}}>
       <h1 style={{ fontSize: "2em", fontWeight: "bold" }}>Welcome to Journal Of Admin Portal</h1>
       <div className="flex items-center mt-5">
          <h1 className="mr-4">Journal Website</h1>
          <Button variant="primary">Click here</Button>
       </div>
       <div className="flex items-center mt-5">
          <h1 className="mr-4">No of Editors&nbsp;&nbsp;:</h1>
          <b>70</b>
       </div>
       <div className="flex items-center mt-5">
          <h1 className="mr-4">No of Issues in Journal&nbsp;&nbsp;:</h1>
          <b>28</b>
       </div>
       <div className="flex items-center mt-5">
          <h1 className="mr-4">Total No Of articales in Journal&nbsp;&nbsp;:</h1>
          <b>3071</b>
       </div>
      </div>
    </div>
    
  );
}

export default Main;
