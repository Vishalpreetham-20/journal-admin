import { map } from "lodash";
import clsx from "clsx";
import { useState, useRef, useEffect, ChangeEvent } from "react";
import Button from "@/components/Base/Button";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import { Dialog, Menu } from "@/components/Base/Headless";
import Table from "@/components/Base/Table";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ThunkDispatch } from "@reduxjs/toolkit";
import { authorList } from "@/stores/author/action";
import { RootState } from "@/stores/store";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import { FiChevronDown, FiChevronUp, FiEdit } from "react-icons/fi";
import moment from "moment";
import React from "react";

// type AuthorListProps = {
//   id: any;
//   children?: React.ReactNode; // Optional children prop
// };


type AuthorListProps = {
  id: any;
  children?: React.ReactNode | ((number: string) => React.ReactNode); // Explicitly require ReactNode as return type
};

interface JournalDataInterface {
  _id: string,
  journal_name: string,
  uuid: string
}

interface AuthorDataInterface {
  _id: string,
  article_uuid: string,
  journal_uuid: string,
  author_name: string,
  author_affiliation_equal_to: string,
  qualification: string,
  department: string,
  designation: string,
  institue_college: string,
  university_name_1: string,
  university_name_2: string,
  other_information_regular_author: string,
  other_information_corresponding_author: string,
  country: string,
  author_type: string,
  telephone: string,
  fax: string,
  email_1: string,
  email_2: string,
  is_equal_cotributor: string
  is_active: boolean,
  is_anchor_id_required_at_affiliation: boolean,
  createdAt: string,
  updatedAt: string
  uuid: string,
  article_title: string,
  journal_name: string,
  anchor_ids: [],
}


interface dataID {
  article_uuid: string,
  journal_uuid: string
}


function Main() {

  const [currentPage, setCurrentPage] = useState<number>(1);
  const location = useLocation();
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [deleteItemUUID, setDeleteItemUUID] = useState("");
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const deleteButtonRef = useRef(null);
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const authorListData: AuthorDataInterface[] = useSelector((state: RootState) => (state.author?.authorData != undefined) ? state.author?.authorData?.data : []);
  const totalItems = useSelector((state: RootState) => (state.author?.authorData != undefined) ? state.author?.authorData?.count : 0)
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
  const [journalUUID, setJournalUUID] = useState("");
  // const dataId:dataID = location.state;
  const [articleUUID, setArticleUUID] = useState("");
  const [journalUUIDS, setJournalUUIDS] = useState("");
  const queryParams = new URLSearchParams(location.search);
  const encodedData = queryParams.get('data');
  const { state } = location; // Get state from Link

  const [dataId, setDataId] = useState<dataID | null>({ journal_uuid: "", article_uuid: "" });
  // useEffect(()=>{
  //   dispatch(authorList(currentPage,itemsPerPage,search,articleUUID,journalUUID))
  // },[currentPage,itemsPerPage,search])




  // useEffect(() => {
  //   if (encodedData) {
  //     try {
  //       const decodedData = atob(decodeURIComponent(encodedData));
  //       const data = JSON.parse(decodedData);
  //       setArticleUUID(data.article_uuid);
  //       setJournalUUIDS(data.journal_uuid)
  //       setDataId(data);
  //       dispatch(authorList(currentPage, itemsPerPage, search, data.article_uuid, data.journal_uuid))
  //     } catch (error) {
  //       console.error("Failed to parse article data:", error);
  //     }
  //   }
  // }, [encodedData, currentPage, itemsPerPage, search]);

  useEffect(() => {
    if (encodedData) {
      try {
        const decodedData = atob(decodeURIComponent(encodedData));
        const data = JSON.parse(decodedData);
        console.log("Decoded data from URL:", data);
        setArticleUUID(data.article_uuid);
        setJournalUUIDS(data.journal_uuid);
        setDataId(data);
        dispatch(authorList(currentPage, itemsPerPage, search, data.article_uuid, data.journal_uuid));
      } catch (error) {
        console.error("Failed to parse article data from URL:", error);
      }
    } else if (state && state.journal_uuid && state.article_uuid) {
      console.log("Using state from Link:", state);
      setArticleUUID(state.article_uuid);
      setJournalUUIDS(state.journal_uuid);
      setDataId({ journal_uuid: state.journal_uuid, article_uuid: state.article_uuid });
      dispatch(authorList(currentPage, itemsPerPage, search, state.article_uuid, state.journal_uuid));
    }
  }, [encodedData, state, currentPage, itemsPerPage, search]);



  useEffect(() => {
    const journalList = async () => {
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
      } catch (error: any) {
        toastFailed(error.message);
      }
    }
    journalList();
  }, [])

  // const AuthorListDataCheck: React.FC<AuthorListProps> = ({ id, children }) => {
  //   const [authorData, setAuthorData] = React.useState<string>("");

  //   React.useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         const accessToken = localStorage.getItem("accessToken");
  //         const response = await fetch(`${API_BASE_URL}/admin/authorListByArticle/${articleUUID}`, {
  //           method: "GET",
  //           headers: {
  //             authorization: `Bearer ${accessToken}`,
  //           },
  //         });

  //         if (!response.ok) {
  //           const errorMessage = await response.text();
  //           throw new Error(JSON.parse(errorMessage).message);
  //         }

  //         const data = await response.json();
  //         console.log(data,"dddat")
  //         data.data.map((ii: any, indd: any) => {
  //           if (ii.uuid === id) {
  //             setAuthorData(indd + 1)
  //           }
  //         })
  //         // setAuthorData(`Author: ${id}`);
  //       } catch (error: any) {
  //         // setAuthorData("Error fetching author");
  //         toastFailed(error.message);
  //       }
  //     };

  //     if (journalUUIDS !== '' && articleUUID !== '') {
  //       fetchData();
  //     }
  //   }, [id]);

  //   return (
  //     <span>
  //       {authorData}
  //       {/* {children && <div>{children}</div>} */}
  //     </span>
  //   );
  // };


  interface AnchorIdDepartmentNumbersProps {
    anchorIds: string[];
  }

  const AnchorIdDepartmentNumbers: React.FC<AnchorIdDepartmentNumbersProps> = ({ anchorIds }) => {
    const [departmentNumbers, setDepartmentNumbers] = React.useState<string[]>([]);

    const handleDepartmentNumber = (id: string, number: string) => {
      setDepartmentNumbers((prev) => {
        const newNumbers = [...prev, number].filter((num, index, arr) => arr.indexOf(num) === index);
        console.log(`Adding department number for id ${id}: ${number}, newNumbers: ${newNumbers}`);
        return newNumbers;
      });
    };

    React.useEffect(() => {
      console.log("AnchorIds changed:", anchorIds);
      setDepartmentNumbers([]); // Reset when anchorIds change
    }, [anchorIds]);

    return (
      <>
        {anchorIds.map((id) => (
          <AuthorListDataCheck key={id} id={id}>
            {(number: string) => {
              if (number) {
                handleDepartmentNumber(id, number);
              }
              return null; // Explicitly return null, which is a valid ReactNode
            }}
          </AuthorListDataCheck>
        ))}
        {departmentNumbers.length > 0 ? departmentNumbers.join(', ') : 'No department numbers'}
      </>
    );
  };


  const AuthorListDataCheck: React.FC<AuthorListProps> = ({ id, children }) => {
    const [authorData, setAuthorData] = React.useState<string>("");

    React.useEffect(() => {
      const fetchData = async () => {
        try {
          const accessToken = localStorage.getItem("accessToken");
          const response = await fetch(`${API_BASE_URL}/admin/authorListByArticle/${articleUUID}`, {
            method: "GET",
            headers: {
              authorization: `Bearer ${accessToken}`,
            },
          });

          if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(JSON.parse(errorMessage).message);
          }

          const data = await response.json();
          console.log("Fetched author list:", data);

          const groupedDepartments: Record<string, AuthorDataInterface[]> = {};
          data.data.forEach((author: AuthorDataInterface) => {
            const key = `${author.department}|${author.institue_college}|${author.university_name_1}`;
            if (!groupedDepartments[key]) {
              groupedDepartments[key] = [];
            }
            groupedDepartments[key].push(author);
          });

          const departmentGroups = Object.values(groupedDepartments);
          let departmentNumber = 0;
          departmentGroups.forEach((group, index) => {
            const authorInGroup = group.find((author) => author.uuid === id);
            if (authorInGroup) {
              departmentNumber = index + 1;
            }
          });

          console.log(`Department number for id ${id}: ${departmentNumber}`);
          setAuthorData(departmentNumber.toString());
        } catch (error: any) {
          toastFailed(error.message);
        }
      };

      if (journalUUIDS !== '' && articleUUID !== '') {
        console.log(`Fetching data with journalUUIDS: ${journalUUIDS}, articleUUID: ${articleUUID}`);
        fetchData();
      } else {
        console.log("journalUUIDS or articleUUID is empty, skipping fetch");
      }
    }, [id, journalUUIDS, articleUUID]);

    return (
      <span>
        {typeof children === 'function' ? children(authorData) : authorData}
        {typeof children !== 'function' && children && <div>{children}</div>}
      </span>
    );
  };
  // Handle page change
  const handlePageChange = (page: number) => {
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



  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(parseInt(event.target.value, 10));
  };
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const deleteItem = async () => {
    if (deleteItemUUID !== "") {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/articleTypeDelete/${deleteItemUUID}`, {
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
        dispatch(authorList(currentPage, itemsPerPage, search, articleUUID, journalUUID))
      } catch (error: any) {
        toastFailed(error.message);
      }
    }
  }

  const updateShowHide = async (uuid: string, is_active: boolean) => {
    try {
      let payload = {
        uuid: uuid,
        is_active: is_active
      }
      const accessToken = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE_URL}/admin/authorShowHide`, {
        method: 'PUT',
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
      dispatch(authorList(currentPage, itemsPerPage, search, articleUUID, journalUUID))
    } catch (error: any) {
      toastFailed(error.message);
    }
  }

  const updateIsAnchorIdRequiredYesNo = async (uuid: string, is_anchor_id_required_at_affiliation: boolean) => {
    try {
      let payload = {
        uuid: uuid,
        is_anchor_id_required_at_affiliation: is_anchor_id_required_at_affiliation
      }
      const accessToken = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE_URL}/admin/isAnchorIdRequiredYesNo`, {
        method: 'PUT',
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
      dispatch(authorList(currentPage, itemsPerPage, search, articleUUID, journalUUID))
    } catch (error: any) {
      toastFailed(error.message);
    }
  }


  return (
    <>
      <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
        <h2 className="mr-auto text-base font-medium">
          List Of Author <br /><small>Article Name:</small>&nbsp;<small style={{ color: 'green' }}>
            {(authorListData != undefined && authorListData.length > 0) ? authorListData[0].article_title : ""}
          </small>
        </h2>

        <Link to={`/author-add?data=${encodedData}`} state={{ journal_uuid: journalUUIDS, article_uuid: articleUUID }}>
          <Button variant="primary">
            <Lucide icon="Plus" /> &nbsp; Add Author
          </Button>
        </Link>&nbsp;
        <Link to="/article-list">
          <Button variant="warning">
            <Lucide icon="ListStart" /> &nbsp; Article List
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
        {/* <FormSelect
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
               </FormSelect> */}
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
      <div className="col-span-12 overflow-auto intro-y lg:overflow-visible" style={{ width: '100%', overflowX: 'auto' }}>
        <Table className="border-spacing-y-[10px] border-separate -mt-2">
          <Table.Thead>
            <Table.Tr>
              <Table.Th className="border-b-0 whitespace-nowrap w-1">
                Sr. No.
              </Table.Th>
              <Table.Th className="border-b-0 whitespace-nowrap">
                Author Name
              </Table.Th>
              <Table.Th className="text-center border-b-0 whitespace-nowrap">
                Status
              </Table.Th>
              <Table.Th className="border-b-0 whitespace-nowrap">
                Type
              </Table.Th>
              <Table.Th className="text-center border-b-0 whitespace-nowrap">
                Date
              </Table.Th>
              <Table.Th className="text-center border-b-0 whitespace-nowrap">
                ACTIONS
              </Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {map(authorListData, (item, index) => {
              console.log(item, "hhh");


              return (
                <Table.Tr key={index} className="intro-x">
                  <Table.Td className="box w-2 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div className="flex">
                      <small>{index + 1}</small>
                    </div>
                  </Table.Td>
                  <Table.Td className="box w-80 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div >
                      <small style={{ color: "#3d96f5", fontWeight: "bold" }}>{item.author_name}</small><br />
                      <small><b>Department :</b>{item.department}</small>, <small><b>Institue/Colleage :</b>{item.institue_college} </small><br />
                      <small><b>Universities :</b>{item.university_name_1}</small><br />
                      <small><b>Country :</b>{item.country}</small><br />
                      <small><b>Pointing to Affiliation -&gt;</b></small>
                      {item?.anchor_ids?.length === 0 && item.is_anchor_id_required_at_affiliation === false && <><small><span style={{ color: 'red' }}>Anchor Ids are not assigned!</span></small></>}
                      {/* {item?.anchor_ids?.length > 0 && item.is_anchor_id_required_at_affiliation === true && (
                        <small>
                          <span>
                            {item.anchor_ids.map((it: any, ind: number) => (
                              <React.Fragment key={ind}>
                                <AuthorListDataCheck id={it} />
                                {ind < item.anchor_ids.length - 1 && ', '}
                              </React.Fragment>
                            ))}
                          </span>
                        </small>
                      )} */}
                      {item?.anchor_ids?.length > 0 && item.is_anchor_id_required_at_affiliation === true && (
                        <small>
                          <span>
                            {/* {console.log(`Rendering anchor_ids for ${item.author_name}:`, item.anchor_ids)} */}
                            <AnchorIdDepartmentNumbers anchorIds={item.anchor_ids} />
                          </span>
                        </small>
                      )}
                      <br /><small><b>Is Equal Contributor  -&gt;</b>{item.is_equal_cotributor}</small><br />
                      {item.is_anchor_id_required_at_affiliation === true && <Link to="/set-anchor-id"
                        state={{
                          article_uuid: item.article_uuid,
                          journal_uuid: item.journal_uuid,
                          author_uuid: item.uuid,
                          author_name: item.author_name,
                          journal_name: item.journal_name,
                          article_title: item.article_title,
                          anchor_ids: item.anchor_ids
                        }}>
                        <small style={{ color: "#3d96f5", fontWeight: "bold" }}>Set Anchorid's (Reset Anchorid's)</small>
                      </Link>}
                    </div>
                  </Table.Td>
                  <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div >
                      {item.is_active === true && <small style={{ fontWeight: "bold", cursor: "pointer" }}>
                        <span style={{ color: 'green' }} onClick={() => updateShowHide(item.uuid, true)}>Show</span> / <span onClick={() => updateShowHide(item.uuid, false)}>Hide</span>
                      </small>}
                      {item.is_active === false && <small style={{ fontWeight: "bold", cursor: "pointer" }}>
                        <span onClick={() => updateShowHide(item.uuid, true)}>Show</span> / <span style={{ color: 'red' }} onClick={() => updateShowHide(item.uuid, false)}>Hide</span>
                      </small>}
                      <br />

                      <small>Anchor Id required at affiliation?</small> &nbsp; &nbsp;
                      {item.is_anchor_id_required_at_affiliation === false && <small style={{ fontWeight: "bold", cursor: "pointer" }}>
                        <span onClick={() => updateIsAnchorIdRequiredYesNo(item.uuid, true)}>Yes</span> / <span style={{ color: 'red' }} onClick={() => updateIsAnchorIdRequiredYesNo(item.uuid, false)}>No</span>
                      </small>}
                      {item.is_anchor_id_required_at_affiliation === true && <small style={{ fontWeight: "bold", cursor: "pointer" }}>
                        <span onClick={() => updateIsAnchorIdRequiredYesNo(item.uuid, true)} style={{ color: 'green' }}>Yes</span> / <span onClick={() => updateIsAnchorIdRequiredYesNo(item.uuid, false)}>No</span>
                      </small>}
                    </div>
                  </Table.Td>

                  <Table.Td className="box w-20 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    {item.author_type.substring(0, 1).toUpperCase() + item.author_type.substring(1)}
                  </Table.Td>
                  <Table.Td className="box w-20 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                    <div className="flex">
                      <small>{moment(item.createdAt).format("DD/MM/YYYY")}</small>
                    </div>
                  </Table.Td>
                  <Table.Td
                    className={clsx([
                      "box w-16 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600",
                      "before:absolute before:inset-y-0 before:left-0 before:my-auto before:block before:h-8 before:w-px before:bg-slate-200 before:dark:bg-darkmode-400",
                    ])}
                  >

                    <div className="flex items-center justify-center">
                      <Link className="flex items-center mr-3" to={`/author-edit?data=${encodedData}`} state={item}>
                        <FiEdit color="text-primary" />
                      </Link>
                      {/* <a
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
                      </a> */}

                    </div>

                  </Table.Td>

                </Table.Tr>
              )

            })}
            {Array.isArray(authorListData) && authorListData.length === 0 && (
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
            {!Array.isArray(authorListData) && (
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
              onClick={() => {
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
