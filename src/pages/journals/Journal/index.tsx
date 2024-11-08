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
import { Base64 } from "@/utils/base64";

interface JournalClassificationDataInterface{
  _id : string,
  name : string,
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
  const [isExpandedRow, setIsExpandedRow] = useState(false);
  const [journalClassificationData, setJournalClassificationData] = useState<JournalClassificationDataInterface[]>([]);
  const [classificationUUID, setClassificationUUID] = useState("");
 
  useEffect(()=>{
    const journalList = async()=>{
      try {
        const accessToken = localStorage.getItem('accessToken');    
        const response = await fetch(`${API_BASE_URL}/admin/journaldropdownList`, {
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
        setJournalClassificationData(data?.data);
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
  
  const toggleExpandedRow = (index: number | null) => {
    setExpandedRow(index === expandedRow ? null : index);
  };

  return (
    <>
        <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                    <h2 className="mr-auto text-base font-medium">
                    Journals  
                    </h2>
                    <Link to="/journal-add">
                      <Button variant="primary">
                          <Lucide icon="Plus" />
                      </Button>
                    </Link>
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
                        setClassificationUUID(event.target.value);
                      }}
              >
             <option value="">Select Journal Classification</option>
             <option value="">All</option>
                 {journalClassificationData.map((item) => (
            <option key={item.uuid} value={item.uuid}>{item.name}</option>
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
                  Journal Classification Name
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Journal Name
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Logo
                </Table.Th>
                <Table.Th className="text-center border-b-0 whitespace-nowrap">
                  ISSN
                </Table.Th>
                <Table.Th className="text-center border-b-0 whitespace-nowrap">
                  is open Access
                </Table.Th>
                <Table.Th className="text-center border-b-0 whitespace-nowrap">
                  Wahtsapp No.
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
              {map(journalListData, (item, index) => {
                  
                 return(
                  <Table.Tr key={index} className="intro-x">
                  <Table.Td  className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div className="flex">
                        <small>{index + 1}</small>
                    </div>
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div className="flex">
                        <small>{item.journal_classifications_name}</small>
                    </div>
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div className="flex">
                        <small>{item.journal_name}</small>
                    </div>
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                  <img 
                    src={item.image_url}
                    alt="logo"
                    crossOrigin="anonymous"
                    style={{
                      width: '100px',
                      height: '100px',
                      objectFit: 'contain',
                      transition: 'transform 0.3s ease',
                    
                    }}
                   
                  />
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <small>{item.issn}</small>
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
                        backgroundColor : (item.is_open_access)?"green":"red"
                      }}
                      />
                      <small>{item.is_open_access ? "YES" : "NO"}</small>
                    </div>
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <small>{item.whatsapp_number}</small>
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
                      <Link className="flex items-center mr-3" to="/journal-edit" state={item}>
                        {/* <Lucide icon="CheckSquare" className="w-4 h-4 mr-1" color="#082884" /> */}
                        <FiEdit color="text-primary"/>
                      </Link>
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
                      <span
                      style={{marginLeft:"1rem"}}
                      onClick={() => toggleExpandedRow(index)}
                    >
                      {expandedRow === index ? (
                        <FiChevronUp /> 
                      ) : (
                        <FiChevronDown />
                      )}
                    </span>
                    </div>
                    {/* Expanded Row */}
                  {expandedRow === index && (
                   <div style={{ alignItems: 'start' }}>
                   <hr className="mt-2 mb-2" />
                   <div className="flex items-center justify-between w-full">
                     <small>Home Page</small>
                     <a href={`/journal-home-add?journalUUID=${ Base64.encode(JSON.stringify({uuid:item.uuid,journal_name:item.journal_name}))}`} target="_blank" rel="noopener noreferrer">
                     {/* <Link className="flex items-center" to="/journal-home-add" state={item}> */}
                       <FiEdit style={{ color: 'blue' }} />
                     {/* </Link> */}
                     </a>
                   </div>
                   {/* <hr className="mt-2 mb-2" />
                   <div className="flex items-center justify-between w-full">
                     <small>About Journal</small>
                     <Link className="flex items-center" to="/reporter-edit" state={item}>
                       <FiEdit style={{ color: 'blue' }} />
                     </Link>
                   </div> */}
                   <hr className="mt-2 mb-2" />
                   <div className="flex items-center justify-between w-full">
                     <small>Journal Editorial Panel</small>
                     <a href={`/journal-editoral-panel-add?journalUUID=${ Base64.encode(JSON.stringify({uuid:item.uuid,journal_name:item.journal_name}))}`} target="_blank" rel="noopener noreferrer">
                     {/* <Link className="flex items-center" to="/journal-editoral-panel-add" state={item}> */}
                       <FiEdit style={{ color: 'blue' }} />
                     {/* </Link> */}
                     </a>
                   </div>
                   <hr className="mt-2 mb-2" />
                   <div className="flex items-center justify-between w-full">
                     <small>Instructions for Authors</small>
                     <a href={`/journal-instruction-author?journalUUID=${ Base64.encode(JSON.stringify({uuid:item.uuid,journal_name:item.journal_name}))}`} target="_blank" rel="noopener noreferrer">
                     {/* <Link className="flex items-center" to="/journal-instruction-author" state={item}> */}
                       <FiEdit style={{ color: 'blue' }} />
                     {/* </Link> */}
                     </a>
                   </div>
                   <hr className="mt-2 mb-2" />
                   <div className="flex items-center justify-between w-full">
                     <small>Submit Manuscript</small>
                     <a href={`/journal-manuscript-add?journalUUID=${ Base64.encode(JSON.stringify({uuid:item.uuid,journal_name:item.journal_name}))}`} target="_blank" rel="noopener noreferrer">
                     {/* <Link className="flex items-center" to="/journal-manuscript-add" state={item}> */}
                       <FiEdit style={{ color: 'blue' }} />
                     {/* </Link> */}
                     </a>
                   </div>
                   <hr className="mt-2 mb-2" />
                   <div className="flex items-center justify-between w-full">
                     <small>Aims And Scope</small>
                     <a href={`/journal-aims-and-scope?journalUUID=${ Base64.encode(JSON.stringify({uuid:item.uuid,journal_name:item.journal_name}))}`} target="_blank" rel="noopener noreferrer">
                     {/* <Link className="flex items-center" to="/journal-aims-and-scope" state={item}> */}
                       <FiEdit style={{ color: 'blue' }} />
                     {/* </Link> */}
                     </a>
                   </div>
                   <hr className="mt-2 mb-2" />
                   <div className="flex items-center justify-between w-full">
                     <small>Special Issues</small>
                     <a href={`/journal-special-issue-add?journalUUID=${ Base64.encode(JSON.stringify({uuid:item.uuid,journal_name:item.journal_name}))}`} target="_blank" rel="noopener noreferrer">
                     {/* <Link className="flex items-center" to="/journal-special-issue-add" state={item}> */}
                       <FiEdit style={{ color: 'blue' }} />
                     {/* </Link> */}
                     </a>
                   </div>
                   <hr className="mt-2 mb-2" />
                   <div className="flex items-center justify-between w-full">
                     <small>Contact</small>
                     <a href={`/journal-contact-add?journalUUID=${ Base64.encode(JSON.stringify({uuid:item.uuid,journal_name:item.journal_name}))}`} target="_blank" rel="noopener noreferrer">
                     {/* <Link className="flex items-center" to="/journal-contact-add" state={item}> */}
                       <FiEdit style={{ color: 'blue' }} />
                     {/* </Link> */}
                     </a>
                   </div>
                 </div>
                 
                
                  )}
                  </Table.Td>
                   
                  </Table.Tr>
                 )
             
                    })}
              {Array.isArray(journalListData) && journalListData.length === 0 && (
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
              {!Array.isArray(journalListData) && (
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
