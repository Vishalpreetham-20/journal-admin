import {map}from "lodash";
import clsx from "clsx";
import { useState, useRef, useEffect, ChangeEvent } from "react";
import fakerData from "@/utils/faker";
import Button from "@/components/Base/Button";
import Pagination from "@/components/Base/Pagination";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import Tippy from "@/components/Base/Tippy";
import { Dialog, Menu } from "@/components/Base/Headless";
import Table from "@/components/Base/Table";
import { Link } from "react-router-dom";
import { useDispatch,useSelector } from 'react-redux';
import { ThunkDispatch } from "@reduxjs/toolkit";
import { articlePressArchiveList } from "@/stores/articleInPressAndArchive/action";
import { RootState } from "@/stores/store";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import { FiChevronDown, FiChevronUp, FiEdit, FiUpload } from "react-icons/fi";
import { Base64 } from "@/utils/base64";
import moment from "moment";
import React from "react";

interface JournalDataInterface{
  _id : string,
  journal_name : string,
  uuid : string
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

interface ArticleInterface{
  _id: string,
  journal_uuid : string,
  article_access_types : string,
  month : string,
  year : string,
  journal_short_name : string,
  article_title : string,
  slug : string,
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
  pdf_url: string,
  pdf : string,
  image : string,
  image_url : string,
  volume_issue : [volumeIssueInterface],
  article_types : [articleInterface],
  journal_highlights : [journalHighlightsInterface],
  doi : string,
  authors : [Authors],
  fulltexts : [fulltexts],
  is_converted_into_new_format : Boolean,
  is_move_to_months: Boolean,
  is_move_to_articleinpress : Boolean,
  is_qc_approval : Boolean,
  is_current_issue_highlight : Boolean,
  is_active : Boolean,
  createdAt : string,
  updatedAt : string,
  uuid : string,
  
}

interface ArticleInpress{
  uuid : string,
  is_move_to_articleinpress: boolean
}

interface ArticleMovetoMonths{
  uuid : string,
  is_move_to_months: boolean
}


function Main() {
  
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  const [itemsPerPage,setItemsPerPage] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [deleteItemUUID, setDeleteItemUUID] = useState("");
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const deleteButtonRef = useRef(null);
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const articleListData: ArticleInterface[] =  useSelector((state: RootState) =>(state.articlePressArchive?.articlePressArchiveData!=undefined)?state.articlePressArchive?.articlePressArchiveData?.data:[]);
  const totalItems = useSelector((state: RootState) =>(state.articlePressArchive?.articlePressArchiveData!=undefined)?state.articlePressArchive?.articlePressArchiveData?.count:0)
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
  const [journalUUID, setJournalUUID] = useState("");
  const month = ["JAN","FEB","MAR", "APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  const [articleType, SetArticleType] = useState("inpress");
  const [articleInpress, setArticleInpress] = useState<ArticleInpress[]>([]);
  const [articleMovetoMonths, setArticleMovetoMonths] = useState<ArticleMovetoMonths[]>([]);

  useEffect(()=>{
    
    const journalList = async()=>{
      try {
        const accessToken = localStorage.getItem('accessToken');    
        const response = await fetch(`${API_BASE_URL}/journal/dropdownList`, {
          method: 'GET',
          headers: {
            'authorization': `Bearer ${accessToken}`
          }
        });
  
        if (!response.ok) {
          const errorMessage = await response.text();
          throw new Error(JSON.parse(errorMessage).message);
        }
        const data = await response.json();
        setJournalData(data?.data);
      } catch (error:any) {
        toastFailed(error.message);
      }
    }
    journalList();
  },[])
  // Handle page change
  const handlePageChange = (page:number) => {
    setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const maxPageLinks = 3; // Maximum number of page links to display
    const pageNumbers = [];

    // Calculate the range of page links to display
    let startPage = Math.max(1, currentPage - Math.floor(maxPageLinks / 2));
    let endPage = Math.min(totalPages, startPage + maxPageLinks - 1);

    // Adjust startPage and endPage if fewer than maxPageLinks available
    if (endPage - startPage + 1 < maxPageLinks) {
      if (currentPage < Math.ceil(maxPageLinks / 2)) {
        endPage = Math.min(totalPages, maxPageLinks);
      } else {
        startPage = Math.max(1, totalPages - maxPageLinks + 1);
      }
    }

    // Add page numbers
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return pageNumbers;
  };

  useEffect(()=>{
    dispatch(articlePressArchiveList(currentPage,itemsPerPage,search,journalUUID, articleType))
  },[currentPage,itemsPerPage,search,journalUUID,articleType])

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(parseInt(event.target.value, 10));
  };
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const deleteItem = async()=>{
    if(deleteItemUUID !== ""){
      try {
        const accessToken = localStorage.getItem('accessToken');    
        const response = await fetch(`${API_BASE_URL}/admin/ArticleDelete/${deleteItemUUID}`, {
          method: 'DELETE',
          headers: {
            'authorization': `Bearer ${accessToken}`
          }
        });
  
        if (!response.ok) {
          const errorMessage = await response.text();
          throw new Error(JSON.parse(errorMessage).message);
        }
        const data = await response.json();
        toastSuccess(data?.message)
        dispatch(articlePressArchiveList(currentPage,itemsPerPage,search, journalUUID, articleType))
      } catch (error:any) {
        toastFailed(error.message);
      }
    }
  }

  const updateOrInsertArticle = (newArticle: ArticleInpress) => {
    setArticleInpress(prevArticles => {
        const { uuid } = newArticle;
        const index = prevArticles.findIndex(article => article.uuid === uuid);
        if (index !== -1) {
            // Update the existing article
            return prevArticles.map(article => 
                article.uuid === uuid ? { ...article, ...newArticle } : article
            );
        } else {
            // Insert the new article
            return [...prevArticles, newArticle];
        }
    });
};

// Update or insert article in the months array
const updateOrInsertArticleMonth = (newArticle: ArticleMovetoMonths) => {
    setArticleMovetoMonths(prevArticles => {
        const { uuid } = newArticle;
        const index = prevArticles.findIndex(article => article.uuid === uuid);
        if (index !== -1) {
            // Update the existing article
            return prevArticles.map(article => 
                article.uuid === uuid ? { ...article, ...newArticle } : article
            );
        } else {
            // Insert the new article
            return [...prevArticles, newArticle];
        }
    });
};

  // Handle checkbox change
const handleCheckboxChange = async(e: React.ChangeEvent<HTMLInputElement>, uuid: string, fieldname: string) => {
  const isChecked = e.target.checked;

  if (fieldname === "updateArticleMovetoMonths") {
    try {
      let payload: any = [];
      if(fieldname == "updateArticleMovetoMonths"){
        payload = [{ uuid, is_move_to_months: isChecked }]
      }
      
     
      const accessToken = localStorage.getItem('accessToken');    
      const response = await fetch(`${API_BASE_URL}/admin/Article/${fieldname}`, {
        method: 'put',
        body: JSON.stringify(payload),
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
      toastSuccess(data?.message)
      dispatch(articlePressArchiveList(currentPage,itemsPerPage,search, journalUUID, articleType))
    } catch (error:any) {
      toastFailed(error.message);
    }
      // updateOrInsertArticleMonth({ uuid, is_move_to_months: isChecked });
      // console.log("Count of true in articleMovetoMonths:", articleMovetoMonths.filter(article => article.is_move_to_months).length);
  }
  if (fieldname === "updateArticleinpress") {
      try {
        let payload: any = [];
        if(fieldname == "updateArticleinpress"){
          payload = [{ uuid, is_move_to_articleinpress: isChecked }]
        }
        
       
        const accessToken = localStorage.getItem('accessToken');    
        const response = await fetch(`${API_BASE_URL}/admin/Article/${fieldname}`, {
          method: 'put',
          body: JSON.stringify(payload),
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
        toastSuccess(data?.message)
        dispatch(articlePressArchiveList(currentPage,itemsPerPage,search, journalUUID, articleType))
      } catch (error:any) {
        toastFailed(error.message);
      }
  }
};

  const handleCheckboxCurrentIssue = async (e: React.ChangeEvent<HTMLInputElement>, uuid: string) => {
    const isChecked = e.target.checked;
    try {
      let payload = {
        is_current_issue_highlight : isChecked,
        uuid : uuid
      }
      const accessToken = localStorage.getItem('accessToken');    
      const response = await fetch(`${API_BASE_URL}/admin/Article/updateArticleToCurrentIssueHighlight`, {
        method: 'put',
        body: JSON.stringify(payload),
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
      toastSuccess(data?.message)
      dispatch(articlePressArchiveList(currentPage,itemsPerPage,search, journalUUID, articleType))
    } catch (error:any) {
      toastFailed(error.message);
    }
  };
  

  return (
    <>
        <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                    <h2 className="mr-auto text-base font-medium">
                    Articles List in Press & Archive 
                    </h2>
                    {/* <Link to="/article-add">
                      <Button variant="primary">
                          <Lucide icon="Plus" /> Add Article
                      </Button>
                    </Link>
                    <a href={`/article-preview?journalUUID=${ Base64.encode(journalUUID)}`} target="_blank" rel="noopener noreferrer">
                        <Button variant="warning">
                            <Lucide icon="ArrowUpRight" /> Preview
                        </Button>
                    </a> */}
      </div>

      <div className="flex flex-wrap justify-between col-span-12 mt-2 mr-5 ml-5 intro-y sm:flex-nowrap">
            <FormSelect className="w-20 mt-3 !box sm:mt-0"
              value={itemsPerPage}
              onChange={handleSelectChange}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={35}>35</option>
              <option value={50}>50</option>
            </FormSelect>
               <FormSelect
                  formSelectSize="sm"
                      className="w-200 mt-3 !box sm:mt-0"
                      aria-label=".form-select-lg example"
                      id="validation-form-1"
                      onChange={(event)=>{
                        setJournalUUID(event.target.value);
                      }}
              >
             <option value="">Select Journal </option>
             <option value="">All</option>
                 {journalData.map((item) => (
            <option key={item.uuid} value={item.uuid}>{item.journal_name}</option>
           ))}
          </FormSelect>
          <h1>Article Type</h1>
          <FormSelect
                  formSelectSize="sm"
                      className="w-200 mt-3 !box sm:mt-0"
                      aria-label=".form-select-lg example"
                      id="validation-form-1"
                      onChange={(event)=>{
                        SetArticleType(event.target.value);
                      }}
              >
             
             <option value="inpress"
             selected={(articleType === 'inpress')?true:false}>In-Press</option>
             <option value="archive"
             selected={(articleType === 'archive')?true:false}>Archive</option>    
          </FormSelect>
          <div className="w-full mt-3 sm:w-auto sm:mt-0 sm:ml-auto md:ml-0">
            <div className="relative w-56 text-slate-500">
              <FormInput
                type="text"
                className="w-56 pr-10 !box"
                placeholder="Search..."
                value={search}
                onChange={handleInputChange}
              />
              <Lucide
                icon="Search"
                className="absolute inset-y-0 right-0 w-4 h-4 my-auto mr-3"
              />
            </div>
          </div>
        </div>
      
         {/* BEGIN: Data List */}
         <div className="col-span-12 overflow-auto intro-y lg:overflow-visible" style={{width:'100%',overflowX : 'auto'}}>
        <Table className="border-separate overflow-auto border-spacing-y-[10px] -mt-2" style={{backgroundColor:'white', padding:10}}>
        {articleListData !== undefined && map(articleListData, (item, index) => (
                <React.Fragment key={index}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #ddd' }}>
                            <td colSpan={3}>Volume {(item.volume_issue.length>0)?item.volume_issue[0].volume:""} , Issue {(item.volume_issue.length>0)?item.volume_issue[0].issue:""}</td>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid #ddd', backgroundColor: "#DCDCDC" }}>
                            <td style={{ borderRight: '1px solid #ddd', padding: '8px' }}>{index + 1}</td>
                            <td style={{ borderRight: '1px solid #ddd', padding: '8px' }}>
                                <small style={{ color: '#0000FF' }}>
                                    {item.article_title }
                                </small>
                                <br />
                                Article Type: {item.article_types[0].name } <br />
                                Author(s): {item.author_name } <br />
                                {/* <Link to="/articles-add-doi" state={item}> */}
                                <a href={`/articles-add-doi?article=${ Base64.encode(JSON.stringify({_id:item._id,journal_uuid:item.journal_uuid,article_title:item.article_title,doi:item.doi,uuid:item.uuid}))}`} target="_blank" rel="noopener noreferrer">
                                  <Button variant="danger">
                                      ADD DOI &gt;&gt;
                                  </Button>
                                </a>
                                DOI : {item.doi}
                                {/* </Link>  */}
                                <br />
                                <small>Article Published date: {moment(item.published_date).format("DD/MM/YYYY")}</small> &#8739; 
                                <small>Page Num {item.start_page_number} - {item.end_page_number}</small> &#8739; 
                                <small>Old Article id: {item.article_old_id || '0'}</small>
                                <table style={{ borderCollapse: 'collapse', border: '1px solid black' }}>
                                    <tbody>
                                        <tr>
                                            <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                <Link to="">
                                                    Abstract &nbsp;<span style={{ color: 'green' }}>&#10004;</span>
                                                </Link>
                                            </th>
                                            <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                <Link to="/html-preview" state={item}>
                                                    HTML &nbsp;<span style={{ color: 'green' }}>&#10004;</span>
                                                </Link>
                                            </th>
                                            <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                {item.pdf &&<a
                                                    href={item.pdf_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{ textDecoration: 'none', color: 'inherit' }}
                                                  >
                                                    PDF &nbsp;<span style={{ color: 'green' }}>&#10004;</span>
                                                  </a>}
                                                {!item.pdf &&<Link to="">
                                                    PDF &nbsp;<span style={{ color: 'red' }}>&#10006;</span>
                                                </Link>}
                                            </th>
                                            
                                            <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                <Link to="/upload-pdf" state={item}>
                                                    <span style={{display:'flex'}}>Upload PDF <FiUpload color="" /></span>
                                                </Link>
                                            </th>
                                            {item.authors.length>0&&<th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                {/* <Link to="/author-list" state={{article_uuid : item.uuid,journal_uuid: item.journal_uuid}}> */}
                                                <a href={`/author-list?data=${encodeURIComponent(btoa(JSON.stringify({article_uuid : item.uuid,journal_uuid: item.journal_uuid})))}`} target="_blank"  rel="noopener noreferrer">
                                                    Authors &nbsp;<span style={{ color: 'green' }}>&#10004;</span>
                                                </a>
                                                {/* </Link> */}
                                            </th>}
                                            {item.authors.length<=0&&<th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                {/* <Link to="/author-list" state={{article_uuid : item.uuid,journal_uuid: item.journal_uuid}}> */}
                                                <a href={`/author-list?data=${encodeURIComponent(btoa(JSON.stringify({article_uuid : item.uuid,journal_uuid: item.journal_uuid})))}`} target="_blank"  rel="noopener noreferrer">
                                                    Authors &nbsp;<span style={{ color: 'red' }}>&#10006;</span>
                                                </a>
                                                {/* </Link> */}
                                            </th>}
                                            {item.fulltexts.length>0&&<th style={{ padding: '5px' }}>
                                             <a href={`/full-text?data=${encodeURIComponent(btoa(JSON.stringify({article_uuid : item.uuid,journal_uuid: item.journal_uuid})))}`} target="_blank"  rel="noopener noreferrer">
                                                {/* <Link to="/full-text" state={{article_uuid : item.uuid,journal_uuid: item.journal_uuid}}> */}
                                                    Fulltext Content &nbsp;<span style={{ color: 'green' }}>&#10004;</span>
                                                {/* </Link> */}
                                                </a>
                                            </th>}
                                            {item.fulltexts.length<=0&&<th style={{ padding: '5px' }}>
                                              <a href={`/full-text?data=${encodeURIComponent(btoa(JSON.stringify({article_uuid : item.uuid,journal_uuid: item.journal_uuid})))}`} target="_blank"  rel="noopener noreferrer">
                                                {/* <Link to="/full-text" state={{article_uuid : item.uuid,journal_uuid: item.journal_uuid}}> */}
                                                    Fulltext Content &nbsp;<span style={{ color: 'red' }}>&#10006;</span>
                                                {/* </Link> */}
                                              </a>
                                            </th>}
                                        </tr>
                                        
                                    </tbody>
                                </table>
                                <table style={{ borderCollapse: 'collapse', border: '1px solid black' }}>
                                    <tbody>
                                        <tr>
                                           <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                <Link to="/new-format" state={{article_uuid : item.uuid,journal_uuid: item.journal_uuid}}>
                                                    Is Converted into new format 
                                                </Link>
                                            </th>
                                            <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                {item.is_converted_into_new_format&&<>
                                                    Yes &nbsp;<span style={{ color: 'green' }}>&#10004;</span>
                                                </>}
                                                {!item.is_converted_into_new_format&&<>
                                                    No &nbsp;<span style={{ color: 'red' }}>&#10006;</span>
                                                </>}
                                            </th>
                                            <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                <Link to="/qc-approval"  state={{article_uuid : item.uuid,journal_uuid: item.journal_uuid}}>
                                                    QC Approval 
                                                </Link>
                                            </th>
                                            <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                               {item.is_qc_approval&&<>
                                                    Yes &nbsp;<span style={{ color: 'green' }}>&#10004;</span>
                                                </>}
                                                {!item.is_qc_approval&&<>
                                                    No &nbsp;<span style={{ color: 'red' }}>&#10006;</span>
                                                </>}
                                            </th>
                                            <th style={{ borderRight: '1px solid black', padding: '5px' }}>
                                                <Link to="/remarks" state={{article_uuid : item.uuid,journal_uuid: item.journal_uuid}}>
                                                    Remarks 
                                                </Link>
                                            </th>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td style={{ padding: '8px' }}>
                            {item.fulltexts.length>0&&<div className="flex items-center">
                                 <input
                                     key={item.uuid}
                                     id={`move-to-months-${item.uuid}`}
                                    type="checkbox"
                                    checked={item.is_move_to_months === true}
                                    onChange={(e) => handleCheckboxChange(e, item.uuid,'updateArticleMovetoMonths')}
                                    value=""
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                  />
                                  <label htmlFor="checked-checkbox" className="ms-2 text-sm "><small  style={{color:"#d68910"}}>({month[Number(item.month)]}-{item.year}) Move to Months</small></label>
                              </div>}
                              {item.fulltexts.length>0&&<div className="flex items-center">
                                 <input
                                     key= {item._id}
                                     id={`move-to-articleinpress-${item.uuid}`}
                                     checked={item.is_move_to_articleinpress === true}
                                    onChange={(e) => handleCheckboxChange(e, item.uuid,'updateArticleinpress')}
                                    type="checkbox"
                                    value=""
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                  />
                                  <label htmlFor="checked-checkbox" className="ms-2 text-sm "><small  style={{color:"#196f3d"}}>Move to Articleinpress</small></label>
                              </div>}
                                  <Link className="flex items-center mr-3" to="/article-edit" state={item}>
                                    <FiEdit color="#0000FF" className="mr-2"/>&nbsp; 
                                    <small style={{ color: "#0000FF" }}>Edit article</small> 
                                  </Link>
                                <br />
                                <div className="flex items-center">
                                  <input
                                     key={item.uuid}
                                     id={`current-issue-highlight-${item.uuid}`}
                                    type="checkbox"
                                    checked={item.is_current_issue_highlight === true}
                                    onChange={(e) => handleCheckboxCurrentIssue(e, item.uuid)}
                                    value=""
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                  />
                                  <label htmlFor="checked-checkbox" className="ms-2 text-sm "><small  style={{color:"#0e6655"}}>current issue highlight</small></label>
                                </div>
                                <small style={{ color: "#c0392b" }}> [Full text Should be completed/ <br/>Article count should be &gt;=5]</small>
                            </td>
                        </tr>
                    </tbody>
                </React.Fragment>
            ))}
           {articleListData == undefined ||articleListData.length == 0 &&<center>No Record Found</center>} 
           
        </Table>
        {/* <div className="bg-gray-100 text-gray-800 rounded-md p-4 shadow-lg sticky bottom-0 left-0 right-0 flex items-center">
          {articleMovetoMonths.filter(article => article.is_move_to_months).length >=2 &&<button onClick={()=>submitData("updateArticleMovetoMonths")} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded mr-2">
            MOVE ALL TO MONTHS
          </button>}
          {articleInpress.filter(article => article.is_move_to_articleinpress).length>=2&&<button onClick={()=>submitData("updateArticleinpress")} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
            MOVE TO ARTICLES IN PRESS
          </button>}
        </div> */}
        </div>
        {/* END: Data List */}
        {/* BEGIN: Pagination */}
        <div className="flex justify-end">
          <div className="flex flex-wrap  items-center col-span-12 intro-y sm:flex-row sm:flex-nowrap">
            <div className="pagination">
              {/* Previous page button */}
              <button
                className="pagination-button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <Lucide icon="ChevronLeft" className="w-4 h-4" />
              </button>

              {/* Page numbers with ellipsis */}
              {currentPage > 1 && <span className="pagination-ellipsis">...</span>}
              {getPageNumbers().map((page) => (
                <button
                  key={page}
                  className={`pagination-button ${currentPage === page ? 'active' : ''}`}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}
              {currentPage < totalPages && <span className="pagination-ellipsis">...</span>}

              {/* Next page button */}
              <button
                className="pagination-button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <Lucide icon="ChevronRight" className="w-4 h-4 " />
              </button>
            </div>
          </div>
        </div>
        {/* END: Pagination */}
     
      {/* BEGIN: Delete Confirmation Modal */}
      <Dialog
        open={deleteConfirmationModal}
        onClose={() => {
          setDeleteConfirmationModal(false);
        }}
        initialFocus={deleteButtonRef}
      >
        <Dialog.Panel>
          <div className="p-5 text-center">
            <Lucide
              icon="XCircle"
              className="w-16 h-16 mx-auto mt-3 text-danger"
            />
            <div className="mt-5 text-3xl">Are you sure?</div>
            <div className="mt-2 text-slate-500">
              Do you really want to delete these records? <br />
              This process cannot be undone.
            </div>
          </div>
          <div className="px-5 pb-8 text-center">
            <Button
              variant="outline-secondary"
              type="button"
              onClick={() => {
                setDeleteConfirmationModal(false);
              }}
              className="w-24 mr-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              type="button"
              className="w-24"
              ref={deleteButtonRef}
              onClick ={()=>{
                setDeleteConfirmationModal(false);
                deleteItem();
              }}
            >
              Delete
            </Button>
          </div>
        </Dialog.Panel>
      </Dialog>
      {/* END: Delete Confirmation Modal */}
    </>
  );
}

export default Main;
