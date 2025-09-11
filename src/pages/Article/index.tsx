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
import { articleList } from "@/stores/articles/action";
import { RootState } from "@/stores/store";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import { FiChevronDown, FiChevronUp, FiEdit } from "react-icons/fi";
import { Base64 } from "@/utils/base64";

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
  image : string,
  image_url : string,
  volume_issue : [volumeIssueInterface],
  article_types : [articleInterface],
  journal_highlights : [journalHighlightsInterface],
  is_active : Boolean,
  createdAt : string,
  updatedAt : string,
  uuid : string,
  issue_type:string,
  
}


function Main() {
  
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  const [itemsPerPage,setItemsPerPage] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [deleteItemUUID, setDeleteItemUUID] = useState("");
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const deleteButtonRef = useRef(null);
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const articleListData: ArticleInterface[] =  useSelector((state: RootState) =>(state.article?.articleData!=undefined)?state.article?.articleData?.data:[]);
  const totalItems = useSelector((state: RootState) =>(state.article?.articleData!=undefined)?state.article?.articleData?.count:0)
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
  const [journalUUID, setJournalUUID] = useState("");
  const month = ["JAN","FEB","MAR", "APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];

  console.log(articleListData,"ddddwq2ad3");
  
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
        console.log(data?.data,"dgetdata")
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
    dispatch(articleList(currentPage,itemsPerPage,search,journalUUID))
  },[currentPage,itemsPerPage,search,journalUUID])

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
        dispatch(articleList(currentPage,itemsPerPage,search, journalUUID))
      } catch (error:any) {
        toastFailed(error.message);
      }
    }
  }
  

  return (
    <>
        <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                    <h2 className="mr-auto text-base font-medium">
                    Articles  
                    </h2>
                    <Link to="/article-add">
                      <Button variant="primary">
                          <Lucide icon="Plus" /> Add Article
                      </Button>
                    </Link>
                    {/* <Link to="/article-preview" state={journalUUID}>
                      <Button variant="warning">
                          <Lucide icon="ArrowUpRight" /> Preview
                      </Button>
                    </Link> */}
                    <a 
                      href={`/article-preview?journalUUID=${ Base64.encode(journalUUID)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={() => {
                        // Preload data for the new tab
                        const encodedJournalUUID = Base64.encode(journalUUID);
                        const cacheKey = `article-preview-${journalUUID}-`;
                        
                        // Check if we already have cached data
                        const existingCache = localStorage.getItem(cacheKey);
                        const cacheTimestamp = localStorage.getItem(`${cacheKey}-timestamp`);
                        const now = Date.now();
                        const cacheExpiry = 2 * 60 * 1000; // 2 minutes cache
                        
                        if (!existingCache || !cacheTimestamp || (now - parseInt(cacheTimestamp)) >= cacheExpiry) {
                          // Preload data in background
                          const accessToken = localStorage.getItem('accessToken');
                          fetch(`${API_BASE_URL}/admin/perviewlist?journal_uuid=${journalUUID}&search=&page=0&limit=10`, {
                            method: 'GET',
                            headers: {
                              'Content-Type': 'application/json',
                              'authorization': `Bearer ${accessToken}`
                            }
                          })
                          .then(response => response.json())
                          .then(data => {
                            // Cache the data for the new tab
                            localStorage.setItem(cacheKey, JSON.stringify(data?.data));
                            localStorage.setItem(`${cacheKey}-timestamp`, now.toString());
                          })
                          .catch(error => {
                            console.log('Preload failed:', error);
                          });
                        }
                      }}
                    >
                        <Button variant="warning">
                            <Lucide icon="ArrowUpRight" /> Preview
                        </Button>
                    </a>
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
          <Table className="border-spacing-y-[10px] border-separate -mt-2">
            <Table.Thead>
              <Table.Tr>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Sr. No.
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Title
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Article Title
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Author name
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Volume
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Special Issue Title
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Month
                </Table.Th>
                <Table.Th className="text-center border-b-0 whitespace-nowrap">
                  Status
                </Table.Th>
                <Table.Th className="text-center border-b-0 whitespace-nowrap">
                  ACTIONS
                </Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {map(articleListData, (item, index) => {
                  
                 return(
                  <Table.Tr key={index} className="intro-x">
                  <Table.Td  className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div className="flex">
                        <small>{index + 1}</small>
                    </div>
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {/* <div className="flex"> */}
                        <small style={{color:'#0000FF'}}>{item.journal_short_name}</small><br />
                        <small>Page Num : {item.start_page_number}-{item.end_page_number}</small>
                    {/* </div> */}
                  </Table.Td>
                  <Table.Td  className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div className="flex">
                        <small>{item.article_title}</small>
                    </div>
                  </Table.Td>
                  <Table.Td  className="box  w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div className="flex">
                        <small>{item.author_name}</small>
                    </div>
                  </Table.Td>
                  
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                     Volume {(item.volume_issue.length>0)?item.volume_issue[0].volume:""} & Issue {(item.volume_issue.length>0)?item.volume_issue[0].issue:""}
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {item.issue_type==="special"?item?.article_title:""}
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                     {month[Number(item.month)]}-{item.year}
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div
                      className={clsx([
                        "flex items-center justify-center",
                      ])}
                    >
                      <div 
                      style={{
                        width: "10px",
                        height :"10px",
                        borderRadius : "50%",
                        marginRight : "10px",
                        backgroundColor : (item.is_active)?"green":"red"
                      }}
                      />
                      <small>{item.is_active ? "Active" : "Inactive"}</small>
                    </div>
                  </Table.Td>
                  
                  <Table.Td
                    className={clsx([
                      "box w-56 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600",
                      "before:absolute before:inset-y-0 before:left-0 before:my-auto before:block before:h-8 before:w-px before:bg-slate-200 before:dark:bg-darkmode-400",
                    ])}
                  >
                    <div className="flex items-center justify-center">
                      <a 
                        className="flex items-center mr-3" 
                        href={`/article-edit?data=${encodeURIComponent(JSON.stringify(item))}`}
                        onClick={(e) => {
                          // Only prevent default for normal left clicks, allow new tab to work
                          if (e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
                            e.preventDefault();
                            
                            try {
                              // Safe JSON serialization to prevent malformed URLs
                              const safeStringify = (obj: any) => {
                                const seen = new WeakSet();
                                return JSON.stringify(obj, (key, value) => {
                                  if (typeof value === 'object' && value !== null) {
                                    if (seen.has(value)) {
                                      return '[Circular Reference]';
                                    }
                                    seen.add(value);
                                  }
                                  // Handle undefined, null, and special values
                                  if (value === undefined) return null;
                                  if (value === null) return null;
                                  if (typeof value === 'string' && value.includes('\u0000')) {
                                    return value.replace(/\u0000/g, ''); // Remove null characters
                                  }
                                  return value;
                                });
                              };
                              
                              const dataString = safeStringify(item);
                              const encodedData = encodeURIComponent(dataString);
                              
                              // Navigate programmatically for normal clicks
                              window.location.href = `/article-edit?data=${encodedData}`;
                            } catch (error) {
                              console.error('Error preparing article data:', error);
                              // Fallback: navigate with minimal data
                              try {
                                const minimalData = {
                                  uuid: item.uuid,
                                  journal_uuid: item.journal_uuid,
                                  article_title: item.article_title || '',
                                  slug: item.slug || '',
                                  issue_type: item.issue_type || 'regular'
                                };
                                const fallbackString = JSON.stringify(minimalData);
                                const fallbackEncoded = encodeURIComponent(fallbackString);
                                window.location.href = `/article-edit?data=${fallbackEncoded}`;
                              } catch (fallbackError) {
                                console.error('Fallback also failed:', fallbackError);
                                // Last resort: navigate without data
                                window.location.href = '/article-edit';
                              }
                            }
                          }
                        }}
                      >
                        <FiEdit color="text-primary"/>
                      </a>
                      <a
                        className="flex items-center text-danger"
                        href="#"
                        onClick={(event) => {
                          setDeleteItemUUID("")
                          event.preventDefault();
                          setDeleteConfirmationModal(true);
                          setDeleteItemUUID(item.uuid);
                        }}
                      >
                        <Lucide icon="Trash2" className="w-4 h-4 mr-1" /> 
                      </a>
                      
                    </div>
                    
                  </Table.Td>
                   
                  </Table.Tr>
                 )
             
                    })}
              {Array.isArray(articleListData) && articleListData.length === 0 && (
                <Table.Tr className="intro-x">
                  <Table.Td 
                    className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600" 
                    colSpan={8}
                  >
                    <div className="flex justify-center">
                      {'Data Not Found......'}
                    </div>
                  </Table.Td>
                </Table.Tr>
              )}
              {!Array.isArray(articleListData) && (
                <Table.Tr className="intro-x">
                  <Table.Td 
                    className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600" 
                    colSpan={8}
                  >
                    <div className="flex justify-center">
                      {'Data Not Found......'}
                    </div>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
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
