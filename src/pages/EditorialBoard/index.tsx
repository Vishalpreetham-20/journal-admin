import {map} from "lodash";
import clsx from "clsx";
import { useState, useRef, useEffect, ChangeEvent } from "react";
import Button from "@/components/Base/Button";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import Tippy from "@/components/Base/Tippy";
import { Dialog, Menu } from "@/components/Base/Headless";
import Table from "@/components/Base/Table";
import  {Link}  from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { useDispatch,useSelector } from 'react-redux';
import { ThunkDispatch } from "@reduxjs/toolkit";
import { editorialboardList } from "@/stores/editorialBoard/action";
import { RootState } from "@/stores/store";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";

interface EditorialBoardInterface{
  _id: string,
  board_type : string,
  name: string,
  image: string,
  about: string,
  biography: string,
  research_interest: string,
  is_active: boolean,
  createdAt: string,
  updatedAt: string,
  uuid: string,
  image_url: string
}

function Main() {
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const deleteButtonRef = useRef(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage,setItemsPerPage] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [deleteItemUUID, setDeleteItemUUID] = useState("");
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const editorialBoardListData: EditorialBoardInterface[] =  useSelector((state: RootState) =>(state.editorialBoard?.editorialBoardData!=undefined)?state.editorialBoard?.editorialBoardData?.data:[]);
  const totalItems = useSelector((state: RootState) =>(state.editorialBoard?.editorialBoardData!=undefined)?state.editorialBoard?.editorialBoardData?.count:0)
  const totalPages = Math.ceil(totalItems / itemsPerPage);
console.log(editorialBoardListData,'editorialBoardListData');
  // Handle page change
  const handlePageChange = (page:number) => {
    // alert(page)
    setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const maxPageLinks = 3; 
    const pageNumbers = [];
    let startPage = Math.max(1, currentPage - Math.floor(maxPageLinks / 2));
    let endPage = Math.min(totalPages, startPage + maxPageLinks - 1);
    if (endPage - startPage + 1 < maxPageLinks) {
      if (currentPage < Math.ceil(maxPageLinks / 2)) {
        endPage = Math.min(totalPages, maxPageLinks);
      } else {
        startPage = Math.max(1, totalPages - maxPageLinks + 1);
      }
    }
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    return pageNumbers;
  };

  useEffect(()=>{
    dispatch(editorialboardList(currentPage,itemsPerPage,search))
  },[currentPage,itemsPerPage,search])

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
        const response = await fetch(`${API_BASE_URL}/admin/editorialBoardDelete/${deleteItemUUID}`, {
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
        dispatch(editorialboardList(currentPage,itemsPerPage,search))
      } catch (error:any) {
        toastFailed(error.message);
      }
    }
  }
  const truncateText = (text:any, maxLength:any) => {
    if(text !== undefined){
      if (text.length <= maxLength) return text;
      return text.substr(0, maxLength) + '...';
    }
  };
  return (
    <>
  
      <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                    <h2 className="mr-auto text-base font-medium">
                    Editorial Board  
                    </h2>
                    <Link to="/editorialBoard-add">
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
          <Table className="border-spacing-y-[10px] border-separate -mt-2" style={{width:'100%',overflowX : 'auto'}}>
            <Table.Thead>
              <Table.Tr>
              <Table.Th className="border-b-0 whitespace-nowrap">
                  Sr. No.
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Board Type
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Name
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Image
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  About
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Biography
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Research Interest
                </Table.Th>
                <Table.Th className="text-center border-b-0 whitespace-nowrap">
                  STATUS
                </Table.Th>
                <Table.Th className="text-center border-b-0 whitespace-nowrap">
                  ACTIONS
                </Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
            {map(editorialBoardListData, (item, index) => (
                <Table.Tr key={index} className="intro-x">
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {(currentPage-1 *0)+index}
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {item.board_type === "editorial" ? "Editor" : `${item.board_type.charAt(0).toUpperCase()}${item.board_type.slice(1)}`}
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {item.name}
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                      <img 
                       src={item.image_url} 
                       crossOrigin="anonymous"
                       style={{ width: '100px', height: '50px', objectFit: 'cover' }}
                       />
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600"
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '10rem', // Adjust as needed
                  }}
                  title={item.about}
                  >
                     <div dangerouslySetInnerHTML={{ __html: truncateText(item.about, 20) }} />
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600"
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '10rem', // Adjust as needed
                  }}
                  title={item.biography}
                  >
                     <div dangerouslySetInnerHTML={{ __html: truncateText(item.biography, 20) }} />
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600"
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '10rem', // Adjust as needed
                  }}
                  title={item.research_interest}
                  >
                     <div dangerouslySetInnerHTML={{ __html: truncateText(item.research_interest, 20) }} />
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
                      {item.is_active ? "Active" : "Inactive"}
                    </div>
                  </Table.Td>
                  <Table.Td
                    className={clsx([
                      "box w-56 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600",
                      "before:absolute before:inset-y-0 before:left-0 before:my-auto before:block before:h-8 before:w-px before:bg-slate-200 before:dark:bg-darkmode-400",
                    ])}
                  >
                    <div className="flex items-center justify-center">
                    <Link className="flex items-center mr-3" to="/editorialBoard-edit" state={item}>
                        {/* <Lucide icon="CheckSquare" className="w-4 h-4 mr-1" /> */}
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
                    </div>
                  </Table.Td>
                </Table.Tr>
              ))}
              {Array.isArray(editorialBoardListData) && editorialBoardListData.length === 0 && (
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
              {!Array.isArray(editorialBoardListData) && (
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
