import React, { useState } from "react";
import {
    PreviewComponent,
    Preview,
  } from "@/components/Base/PreviewComponent";
  
  import Button from "@/components/Base/Button";
  import Lucide from "@/components/Base/Lucide";
  import { Link, useNavigate, useLocation } from "react-router-dom";
  import "react-image-upload/dist/index.css";
  import { Base64 } from "@/utils/base64";

  
  
  interface ArticlePreviewInterface{
    _id: string,
    journal_uuid : string,
    article_access_types : string,
    month : string,
    year : string,
    journal_short_name : string,
    article_title : string,
    keyword : string,
    related_journal_highlights : any,
    author_name :  string,
    abstract :  string,
    start_page_number : string,
    end_page_number : string,
    received_date : string,
    manuscript_number : string,
    editor_assigned : string,
    pre_qc_number : string,
    reviewed_date : string,
    qc_number : string,
    revised_date : string,
    revised_manuscript_number : string,
    accepted_date : string,
    published_date : string,
    article_citation : string,
    article_copyright: string,
    sources_of_funding : string,
    competing_interests : string,
    supplimentory_file : string,
    article_old_id : string,
    old_pdf_name : string,
    image : string,
    image_url : string,
    volume_issue : [volumeIssueInterface],
    article_types : [articleInterface],
    journal_highlights : [journalHighlightsInterface],
    is_qc_approval : Boolean,
    is_converted_into_new_format : Boolean,
    fulltexts : [fulltexts],
    authors : [Authors],
    is_active : Boolean,
    createdAt : string,
    updatedAt : string,
    uuid : string,
  }

  interface headingDetails{
    __id : string,
    heading : string,
    uuid : string
   }
  
   interface fulltexts{
    _id :  string,
    heading_uuid :  string,
    content : string,
    uuid : string,
    heading_details : [headingDetails]
   }
  
   interface Authors{
    _id :  string,
    author_name : string,
    author_affiliation_equal_to : string,
    qualification : string,
    department : string,
    university_name_1 : string,
    university_name_2 : string,
    other_information_regular_author : string,
    other_information_corresponding_author : string,
    country : string,
    author_type : string,
    telephone : string,
    fax : string,
    email_1 : string,
    email_2 : string,
    is_equal_cotributor : string,
    uuid : string,
    designation : string,
    institue_college : string
   }

  interface volumeIssueInterface{
    _id: string,
    issue_type: string,
    volume : string,
    issue: string,
    uuid: string
   }
   interface articleInterface{
      _id : string,
      name : string,
      uuid : string
   }
   interface journalHighlightsInterface{
    _id : string,
    highlight_name : string,
    highlight_content : string,
    uuid : string
   }

  function Main() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Add useEffect for comprehensive debugging
  React.useEffect(() => {
    console.log("=== HTML Preview Debug Info ===");
    console.log("Location state:", location.state);
    console.log("URL search params:", window.location.search);
    console.log("All localStorage keys:", Object.keys(localStorage));
    
    // Check for html-preview-state
    const storedData = localStorage.getItem("html-preview-state");
    console.log("Stored html-preview-state:", storedData);
    
    // Check for URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const dataParam = urlParams.get('data');
    console.log("URL data parameter:", dataParam);
    
    if (dataParam) {
      try {
        const decodedData = JSON.parse(decodeURIComponent(dataParam));
        console.log("URL data decoded successfully:", decodedData);
      } catch (error) {
        console.error("URL data decode error:", error);
      }
    }
  }, []);
  
  // Try to get data from location.state first, then from localStorage
  let HtmlPreviewData: ArticlePreviewInterface | null = null;
  
  console.log("HTML Preview Page - Location state:", location.state);
  console.log("HTML Preview Page - All localStorage keys:", Object.keys(localStorage));
  console.log("HTML Preview Page - URL search params:", window.location.search);
  
  if (location.state) {
    HtmlPreviewData = location.state;
    console.log("Using location.state data:", HtmlPreviewData);
  } else {
    // Try to get from localStorage (for new tab scenarios)
    const storedData = localStorage.getItem("html-preview-state");
    const storedTimestamp = localStorage.getItem("html-preview-state-timestamp");
    console.log("Stored data from localStorage:", storedData);
    console.log("Stored timestamp from localStorage:", storedTimestamp);
    
    if (storedData && storedTimestamp) {
      try {
        HtmlPreviewData = JSON.parse(storedData);
        // Clean up localStorage after retrieving
        localStorage.removeItem("html-preview-state");
        localStorage.removeItem("html-preview-state-timestamp");
        console.log("Successfully parsed localStorage data:", HtmlPreviewData);
      } catch (error) {
        console.error("Error parsing stored data:", error);
        return (
          <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium" style={{ color: "red" }}>
              Invalid data. Please go back and try again.
            </h2>
            <Button variant="primary" onClick={() => window.close()}>
              <Lucide icon="CornerUpLeft" />
            </Button>
          </div>
        );
      }
    } else {
      // Try to get from URL parameters as last resort
      const urlParams = new URLSearchParams(window.location.search);
      const dataParam = urlParams.get('data');
      console.log("URL data parameter:", dataParam);
      if (dataParam) {
        try {
          const decodedData = JSON.parse(decodeURIComponent(dataParam));
          HtmlPreviewData = decodedData;
          console.log("Successfully parsed URL parameter data:", HtmlPreviewData);
        } catch (error) {
          console.error("Error parsing URL parameter data:", error);
          // Try without decodeURIComponent as fallback
          try {
            const decodedData = JSON.parse(dataParam);
            HtmlPreviewData = decodedData;
            console.log("Successfully parsed URL parameter data (fallback):", HtmlPreviewData);
          } catch (fallbackError) {
            console.error("Error parsing URL parameter data (fallback):", fallbackError);
          }
        }
      }
      
      if (!HtmlPreviewData) {
        return (
          <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium" style={{ color: "red" }}>
              No data available. Please go back and try again.
            </h2>
            <Button variant="primary" onClick={() => window.close()}>
              <Lucide icon="CornerUpLeft" />
            </Button>
          </div>
        );
      }
    }
  }

  // Check if we have valid data before rendering
  if (!HtmlPreviewData) {
    return (
      <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
        <h2 className="mr-auto text-base font-medium" style={{ color: "red" }}>
          No data available. Please go back and try again.
        </h2>
        <Button variant="primary" onClick={() => window.close()}>
          <Lucide icon="CornerUpLeft" />
        </Button>
      </div>
    );
  }

  // Validate that we have the required fields
  if (!HtmlPreviewData.journal_uuid) {
    console.error("Missing journal_uuid in data:", HtmlPreviewData);
    return (
      <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
        <h2 className="mr-auto text-base font-medium" style={{ color: "red" }}>
          Invalid article data. Missing required information.
        </h2>
        <Button variant="primary" onClick={() => window.close()}>
          <Lucide icon="CornerUpLeft" />
        </Button>
      </div>
    );
  }

  return (
    <>
      {/* BEGIN: Form Validation */}
      <PreviewComponent className="intro-y box">
        <>
          <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium">
              Article previw HTML
            </h2>
            {/* <Link to="/article-preview" state={HtmlPreviewData.journal_uuid}> */}
            <a href={`/article-preview?journalUUID=${encodeURIComponent(Base64.encode(HtmlPreviewData?.journal_uuid || ''))}`}  rel="noopener noreferrer">
              <Button variant="primary">
                  <Lucide icon="CornerUpLeft" />
              </Button>
            </a>
            {/* </Link> */}
          </div>
          <div className="p-5">
            <Preview>
                <div className="col-span-12 mt-5">
                    <h1 style={{fontSize:18, color:"#838990"}}><b>{HtmlPreviewData?.article_title || 'No Title'}</b></h1>
                </div>
                <div className="col-span-12 mt-2">
                        <b>{HtmlPreviewData?.author_name || 'No Author'} </b>
                </div>
                <div className="col-span-12 mt-2">
                       <div>
                         <b>corresponding:</b>
                         <div>
                           {HtmlPreviewData?.authors && HtmlPreviewData.authors.length > 0 ? (
                             HtmlPreviewData.authors
                               .filter((item) => item.author_type === "corresponding")
                               .length > 0 ? (
                                 HtmlPreviewData.authors
                                   .filter((item) => item.author_type === "corresponding")
                                   .map((item, idx) => (
                                     <span key={idx}>
                                       {item.author_name}
                                       {item.department ? `, ${item.department}` : ""}
                                       {item.email_1 ? `, ${item.email_1}` : ""}
                                       <br />
                                     </span>
                                   ))
                               ) : (
                                 <span>No corresponding authors</span>
                               )
                           ) : (
                             <span>No corresponding authors</span>
                           )}
                         </div>
                       </div>
                </div>
                {HtmlPreviewData?.fulltexts?.map((item, index) =>
                     <div key={index}>
                     <div className="col-span-12 mt-3">
                           <h1><b>{item?.heading_details?.[0]?.heading || 'No Heading'} </b></h1><b />
                     </div>
                     <div className="col-span-12 mt-5">
                     <div dangerouslySetInnerHTML={{ __html: item?.content || '' }} />    
                     </div>
                   </div>
                )
                 
                }                      
             
            </Preview>
            
          </div>
        </>
      </PreviewComponent>
      {/* END: Form Validation */}
    </>
  );
}
  
  export default Main;
  