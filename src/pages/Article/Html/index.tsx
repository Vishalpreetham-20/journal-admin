import { useState } from "react";
import {
    PreviewComponent,
    Preview,
  } from "@/components/Base/PreviewComponent";
  
  import Button from "@/components/Base/Button";
  import Lucide from "@/components/Base/Lucide";
  import { Link, useNavigate, useLocation } from "react-router-dom";
  import "react-image-upload/dist/index.css";

  
  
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
    const HtmlPreviewData:ArticlePreviewInterface =location.state;

  

    
   
    
    
  
    return (
      <>
        
        
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
             
                <>
                  <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                    <h2 className="mr-auto text-base font-medium">
                      Article previw HTML
                    </h2>
                    <Link to="/article-preview" state={HtmlPreviewData.journal_uuid}>
                      <Button variant="primary">
                          <Lucide icon="CornerUpLeft" />
                      </Button>
                    </Link>
                  </div>
                  <div className="p-5">
                    <Preview>
                        <div className="col-span-12 mt-5">
                            <h1 style={{fontSize:18, color:"#838990"}}><b>{HtmlPreviewData.article_title}</b></h1>
                        </div>
                        <div className="col-span-12 mt-2">
                                <b>{HtmlPreviewData.author_name} </b>
                        </div>
                        <div className="col-span-12 mt-2">
                                <b>Correspondence : </b>Tnley Deraj, Department Of Molecular Biology University Of Punjab, Lahore Pakistan. Email: <span style={{color:"#3387e9"}}>sana.s@gmail.com</span>
                        </div>
                        <div className="col-span-12 mt-3">
                                <h1><b>Abstarct </b></h1><b />
                        </div>
                        <div className="col-span-12 mt-5">
                          <div dangerouslySetInnerHTML={{ __html: HtmlPreviewData.abstract }} />    
                        </div>
                        <div className="col-span-12 mt-3">
                                <h1><b>Introduction </b></h1><b />
                        </div>
                        <div className="col-span-12 mt-5">
                          <div dangerouslySetInnerHTML={{ __html: HtmlPreviewData.abstract }} />    
                        </div>
                  
                        {/* <div className="grid grid-cols-12 gap-6 mt-5">
                            <div className="col-span-12 intro-y lg:col-span-6"></div>
                            <div className="col-span-12 intro-y lg:col-span-6">
                              <Button variant="primary" type="submit" className="mt-5">
                                Submit
                              </Button>
                            </div>
                        </div> */}
                        
                     
                    </Preview>
                    
                  </div>
                </>
      
            </PreviewComponent>
            {/* END: Form Validation */}
           
         
      </>
    );
  }
  
  export default Main;
  