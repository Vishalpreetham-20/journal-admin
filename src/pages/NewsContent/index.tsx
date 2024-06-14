import {map} from "lodash";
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
import moment from 'moment';
import { useDispatch,useSelector } from 'react-redux';
import { ThunkDispatch } from "@reduxjs/toolkit";
import { newscontentList } from "@/stores/newscontent/action";
import { RootState } from "@/stores/store";
import { FiEdit } from "react-icons/fi";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";

interface NewsContentInterface{
  _id: string,
  language_uuid: string,
  category_uuid: string,
  sub_category_name : string,
  sub_category_uuid : string,
  reporter_uuid: string,
  content_type: string,
  title: string,
  news_content: string,
  is_active: boolean,
  is_delete: boolean,
  createdAt: string,
  updatedAt: string,
  uuid: string,
  image: string,
  video_thumbnail_link: any,
  language_name: string,
  category_name: string,
  reporter_name: string
}

function Main() {
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [deleteItemUUID, setDeleteItemUUID] = useState("");
  const deleteButtonRef = useRef(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage,setItemsPerPage] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const newscontentListData: NewsContentInterface[] =  useSelector((state: RootState) =>(state.newscontent?.newscontentData!=undefined)?state.newscontent?.newscontentData?.data:[]);
  const totalItems = useSelector((state: RootState) =>(state.newscontent?.newscontentData!=undefined)?state.newscontent?.newscontentData?.count:0)
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const role = useSelector((state: RootState) => state.auth.login_user?.user.role)

  // Handle page change
  const handlePageChange = (page:number) => {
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
    dispatch(newscontentList(currentPage,itemsPerPage,search, role))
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
        const response = await fetch(`${API_BASE_URL}/newsContentDelete/${deleteItemUUID}`, {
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
        dispatch(newscontentList(currentPage,itemsPerPage,search, role))
      } catch (error:any) {
        toastFailed(error.message);
      }
    }
  }

  return (
    <>
        <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium">
              News Content  
            </h2>
            <Link to="/news-content-add">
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
                  News Date
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Language
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  CATEGORY
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  SUB CATEGORY
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Reporter
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Content Type
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Title
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Content
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Image
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Video
                </Table.Th>
                <Table.Th className="border-b-0 whitespace-nowrap">
                  Multiple image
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
            {map(newscontentListData, (item, index) => (
                <Table.Tr key={index} className="intro-x">
                    <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {moment(item.createdAt).format('MMMM DD, YYYY HH:mm')}
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {item.language_name}
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                     {item.category_name}
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                     {item.sub_category_name}
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                     {item.reporter_name}
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                     {item.content_type}
                  </Table.Td>
                  <Table.Td
                    className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600"
                    style={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '10rem', 
                    }}
                    title={item.title} 
                  >
                    {item.title.length > 20 ? `${item.title.substring(0, 20)}...` : item.title}
                  </Table.Td>
                  <Table.Td 
                  className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600"
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '10rem', // Adjust as needed
                  }}
                  title={item.news_content}
                  >
                      {item.news_content.length > 20 ? `${item.news_content.substring(0, 20)}...` : item.news_content}
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {item.image !== ""&&<div className="w-10 h-10 image-fit zoom-in">
                            <Tippy
                            as="img"
                            alt="Midone Tailwind HTML Admin Template"
                            className="rounded-full shadow-[0px_0px_0px_2px_#fff,_1px_1px_5px_rgba(0,0,0,0.32)] dark:shadow-[0px_0px_0px_2px_#3f4865,_1px_1px_5px_rgba(0,0,0,0.32)]"
                            src={item.image}
                            content={``}
                            crossOrigin="anonymous"
                            />
                    </div>}
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {(item.video_thumbnail_link !== "" && item.video_thumbnail_link !== null && item.video_thumbnail_link !== undefined)&&<div className="w-10 h-10 image-fit zoom-in">
                            <Tippy
                            as="img"
                            alt="Midone Tailwind HTML Admin Template"
                            className="rounded-full shadow-[0px_0px_0px_2px_#fff,_1px_1px_5px_rgba(0,0,0,0.32)] dark:shadow-[0px_0px_0px_2px_#3f4865,_1px_1px_5px_rgba(0,0,0,0.32)]"
                            src={item.video_thumbnail_link}
                            content={``}
                           
                            />
                    </div>}
                  </Table.Td>
                  <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                     {'No'}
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
                      <Link className="flex items-center mr-3" to="/news-content-edit" state={item}>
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
              {Array.isArray(newscontentListData) && newscontentListData.length === 0 && (
                <Table.Tr className="intro-x">
                  <Table.Td 
                    className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600" 
                    colSpan={13}
                  >
                    <div className="flex justify-center">
                      {'Data Not Found......'}
                    </div>
                  </Table.Td>
                </Table.Tr>
              )}
              {!Array.isArray(newscontentListData) && (
                <Table.Tr className="intro-x">
                  <Table.Td 
                    className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600" 
                    colSpan={13}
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
