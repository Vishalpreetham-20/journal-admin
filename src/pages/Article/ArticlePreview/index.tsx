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
import { journalList } from "@/stores/journals/actions";
import { RootState } from "@/stores/store";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import { FiChevronDown, FiChevronUp, FiEdit } from "react-icons/fi";

interface JournalDataInterface{
  _id : string,
  journal_name : string,
  uuid : string
 }

interface JournalInterface{
  _id: string,
  journal_classification_uuid : string,
  journal_name : string,
  journal_slug : string,
  logo : string,
  image_url :string;
  issn : string,
  whatsapp_number : string,
  is_open_access : Boolean,
  is_active : Boolean,
  createdAt : string,
  updatedAt : string,
  uuid : string,
  journal_classifications_name : string
}


function Main() {
  
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  const [itemsPerPage,setItemsPerPage] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [deleteItemUUID, setDeleteItemUUID] = useState("");
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const deleteButtonRef = useRef(null);
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const journalListData: JournalInterface[] =  useSelector((state: RootState) =>(state.journals?.journalData!=undefined)?state.journals?.journalData?.data:[]);
  const totalItems = useSelector((state: RootState) =>(state.journals?.journalData!=undefined)?state.journals?.journalData?.count:0)
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
  const [classificationUUID, setClassificationUUID] = useState("");
 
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
    dispatch(journalList(currentPage,itemsPerPage,search,classificationUUID))
  },[currentPage,itemsPerPage,search,classificationUUID])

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
        const response = await fetch(`${API_BASE_URL}/admin/journalDelete/${deleteItemUUID}`, {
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
        dispatch(journalList(currentPage,itemsPerPage,search, classificationUUID))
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
                    <Link to="/article-list">
                        <Button variant="primary">
                            <Lucide icon="CornerUpLeft" />
                        </Button>
                    </Link>
      </div>

       
      
        {/* BEGIN: Data List */}
        <div className="col-span-12 overflow-auto intro-y lg:overflow-visible" style={{width:'100%',overflowX : 'auto'}}>
        <Table className="border-separate border-spacing-y-[10px] -mt-2" style={{backgroundColor:'white', padding:10}}>
            <thead>
                <tr style={{borderBottom: '1px solid #ddd'}}>
                <td colSpan={3}>Volume 9, Issue 12</td>
                </tr>
            </thead>
            <tbody>
                <tr style={{borderBottom: '1px solid #ddd', backgroundColor:"#DCDCDC"}}>
                <td style={{borderRight: '1px solid #ddd', padding: '8px'}}>1</td>
                <td style={{borderRight: '1px solid #ddd', padding: '8px'}}>
                    <small style={{color:'#0000FF'}}>Expression of P53 Protein in Premaligant and Malignant Lession of the oral Cavity</small><br />
                    Article Type: Research Article <br />
                    Author(s): Bindthiya RC Babu AR Subasree and Ramalakshmi *, <br />
                    <Button variant="danger">
                    ADD ODI &gt;&gt;
                    </Button> <br />
                    <small>Article Published date: 2021-12-22</small> &#8739; <small>Page Num 512-524</small> &#8739; <small>Old Article id: 0</small>
                    <table style={{ borderCollapse:'collapse', border:'1px solid black'}}>
                        <tr>
                            <Link to="">
                               <th style={{borderRight:' 1px solid black', padding:'5px'}}>Abstract &nbsp;<span style={{color:'red'}}>&#10006;</span></th>
                            </Link>
                            <Link to="">
                              <th style={{ borderRight:' 1px solid black',padding:'5px'}}>HTML  &nbsp;<span style={{color:'green'}}>&#10004;</span></th>
                            </Link>
                            <Link to="">
                              <th style={{borderRight:' 1px solid black', padding:'5px'}}>PDF  &nbsp;<span style={{color:'red'}}>&#10006;</span></th>
                            </Link>
                            <Link to="">
                              <th style={{borderRight:' 1px solid black', padding:'5px'}}>Upload PDF  &nbsp;<span style={{color:'red'}}>&#10006;</span></th>
                            </Link>
                            <Link to="">
                               <th style={{borderRight:' 1px solid black', padding:'5px'}}>Authors  &nbsp;<span style={{color:'green'}}>&#10004;</span></th>
                            </Link>
                            <Link to="">
                                <th style={{padding:'5px'}}>Fulltext Content  &nbsp;<span style={{color:'red'}}>&#10006;</span></th>
                            </Link>
                        </tr>
                    </table>
                </td>
                <td style={{padding: '8px'}}>
                    <Link className="flex items-center mr-3" to="" >
                    <FiEdit color="#0000FF"/>&nbsp; <small style={{color : "#0000FF"}}>Edit article</small> <br />
                    </Link>
                    <small style={{color : "#c0392b"}}> [Full text Should be completed]</small>
                </td>
                </tr>
            </tbody>
           
            <thead>
                <tr style={{borderBottom: '1px solid #ddd'}}>
                <td colSpan={3}>Volume 9, Issue 12</td>
                </tr>
            </thead>
            <tbody>
                <tr style={{borderBottom: '1px solid #ddd', backgroundColor:"#DCDCDC"}}>
                <td style={{borderRight: '1px solid #ddd', padding: '8px'}}>1</td>
                <td style={{borderRight: '1px solid #ddd', padding: '8px'}}>
                    <small style={{color:'#0000FF'}}>Expression of P53 Protein in Premaligant and Malignant Lession of the oral Cavity</small><br />
                    Article Type: Research Article <br />
                    Author(s): Bindthiya RC Babu AR Subasree and Ramalakshmi *, <br />
                    <Button variant="danger">
                    ADD ODI &gt;&gt;
                    </Button> <br />
                    <small>Article Published date: 2021-12-22</small> &#8739; <small>Page Num 512-524</small> &#8739; <small>Old Article id: 0</small>
                    <table style={{ borderCollapse:'collapse', border:'1px solid black'}}>
                        <tr>
                            <Link to="">
                               <th style={{borderRight:' 1px solid black', padding:'5px'}}>Abstract &nbsp;<span style={{color:'red'}}>&#10006;</span></th>
                            </Link>
                            <Link to="">
                              <th style={{ borderRight:' 1px solid black',padding:'5px'}}>HTML  &nbsp;<span style={{color:'green'}}>&#10004;</span></th>
                            </Link>
                            <Link to="">
                              <th style={{borderRight:' 1px solid black', padding:'5px'}}>PDF  &nbsp;<span style={{color:'red'}}>&#10006;</span></th>
                            </Link>
                            <Link to="">
                              <th style={{borderRight:' 1px solid black', padding:'5px'}}>Upload PDF  &nbsp;<span style={{color:'red'}}>&#10006;</span></th>
                            </Link>
                            <Link to="">
                               <th style={{borderRight:' 1px solid black', padding:'5px'}}>Authors  &nbsp;<span style={{color:'green'}}>&#10004;</span></th>
                            </Link>
                            <Link to="">
                                <th style={{padding:'5px'}}>Fulltext Content  &nbsp;<span style={{color:'red'}}>&#10006;</span></th>
                            </Link>
                        </tr>
                    </table>
                </td>
                <td style={{padding: '8px'}}>
                    <Link className="flex items-center mr-3" to="" >
                    <FiEdit color="#0000FF"/>&nbsp; <small style={{color : "#0000FF"}}>Edit article</small> <br />
                    </Link>
                    <small style={{color : "#c0392b"}}> [Full text Should be completed]</small>
                </td>
                </tr>
            </tbody>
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
