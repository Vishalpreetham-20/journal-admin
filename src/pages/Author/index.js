import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { map } from "lodash";
import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import Button from "@/components/Base/Button";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import { Dialog } from "@/components/Base/Headless";
import Table from "@/components/Base/Table";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { authorList } from "@/stores/author/action";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import { FiEdit } from "react-icons/fi";
import moment from "moment";
import React from "react";
function Main() {
    const [currentPage, setCurrentPage] = useState(1);
    const location = useLocation();
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [search, setSearch] = useState("");
    const [deleteItemUUID, setDeleteItemUUID] = useState("");
    const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
    const deleteButtonRef = useRef(null);
    const dispatch = useDispatch();
    const authorListData = useSelector((state) => (state.author?.authorData != undefined) ? state.author?.authorData?.data : []);
    const totalItems = useSelector((state) => (state.author?.authorData != undefined) ? state.author?.authorData?.count : 0);
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const [journalData, setJournalData] = useState([]);
    const [journalUUID, setJournalUUID] = useState("");
    // const dataId:dataID = location.state;
    const [articleUUID, setArticleUUID] = useState("");
    const [journalUUIDS, setJournalUUIDS] = useState("");
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('data');
    const [dataId, setDataId] = useState({ journal_uuid: "", article_uuid: "" });
    // useEffect(()=>{
    //   dispatch(authorList(currentPage,itemsPerPage,search,articleUUID,journalUUID))
    // },[currentPage,itemsPerPage,search])
    useEffect(() => {
        if (encodedData) {
            try {
                const decodedData = atob(decodeURIComponent(encodedData));
                const data = JSON.parse(decodedData);
                setArticleUUID(data.article_uuid);
                setJournalUUIDS(data.journal_uuid);
                setDataId(data);
                dispatch(authorList(currentPage, itemsPerPage, search, data.article_uuid, data.journal_uuid));
            }
            catch (error) {
                console.error("Failed to parse article data:", error);
            }
        }
    }, [encodedData, currentPage, itemsPerPage, search]);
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
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        journalList();
    }, []);
    // Handle page change
    const handlePageChange = (page) => {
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
            }
            else {
                startPage = Math.max(1, totalPages - maxPageLinks + 1);
            }
        }
        // Add page numbers
        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }
        return pageNumbers;
    };
    const handleSelectChange = (event) => {
        setItemsPerPage(parseInt(event.target.value, 10));
    };
    const handleInputChange = (event) => {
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
                toastSuccess(data?.message);
                dispatch(authorList(currentPage, itemsPerPage, search, articleUUID, journalUUID));
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    const updateShowHide = async (uuid, is_active) => {
        try {
            let payload = {
                uuid: uuid,
                is_active: is_active
            };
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
            toastSuccess(data?.message);
            dispatch(authorList(currentPage, itemsPerPage, search, articleUUID, journalUUID));
        }
        catch (error) {
            toastFailed(error.message);
        }
    };
    const updateIsAnchorIdRequiredYesNo = async (uuid, is_anchor_id_required_at_affiliation) => {
        try {
            let payload = {
                uuid: uuid,
                is_anchor_id_required_at_affiliation: is_anchor_id_required_at_affiliation
            };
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
            toastSuccess(data?.message);
            dispatch(authorList(currentPage, itemsPerPage, search, articleUUID, journalUUID));
        }
        catch (error) {
            toastFailed(error.message);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", children: ["List Of Author ", _jsx("br", {}), _jsx("small", { children: "Article Name:" }), "\u00A0", _jsx("small", { style: { color: 'green' }, children: (authorListData != undefined && authorListData.length > 0) ? authorListData[0].article_title : "" })] }), _jsx(Link, { to: "/author-add", state: { journal_uuid: journalUUIDS, article_uuid: articleUUID }, children: _jsxs(Button, { variant: "primary", children: [_jsx(Lucide, { icon: "Plus" }), " \u00A0 Add Author"] }) }), "\u00A0", _jsx(Link, { to: "/article-list", children: _jsxs(Button, { variant: "warning", children: [_jsx(Lucide, { icon: "ListStart" }), " \u00A0 Article List"] }) })] }), _jsxs("div", { className: "flex flex-wrap justify-between col-span-12 mt-2 mr-5 ml-5 intro-y sm:flex-nowrap", children: [_jsxs(FormSelect, { className: "w-20 mt-3 !box sm:mt-0", value: itemsPerPage, onChange: handleSelectChange, children: [_jsx("option", { value: 10, children: "10" }), _jsx("option", { value: 25, children: "25" }), _jsx("option", { value: 35, children: "35" }), _jsx("option", { value: 50, children: "50" })] }), _jsx("div", { className: "w-full mt-3 sm:w-auto sm:mt-0 sm:ml-auto md:ml-0", children: _jsxs("div", { className: "relative w-56 text-slate-500", children: [_jsx(FormInput, { type: "text", className: "w-56 pr-10 !box", placeholder: "Search...", value: search, onChange: handleInputChange }), _jsx(Lucide, { icon: "Search", className: "absolute inset-y-0 right-0 w-4 h-4 my-auto mr-3" })] }) })] }), _jsx("div", { className: "col-span-12 overflow-auto intro-y lg:overflow-visible", style: { width: '100%', overflowX: 'auto' }, children: _jsxs(Table, { className: "border-spacing-y-[10px] border-separate -mt-2", children: [_jsx(Table.Thead, { children: _jsxs(Table.Tr, { children: [_jsx(Table.Th, { className: "border-b-0 whitespace-nowrap w-1", children: "Sr. No." }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Author Name" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "Status" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Type" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "Date" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "ACTIONS" })] }) }), _jsxs(Table.Tbody, { children: [map(authorListData, (item, index) => {
                                    return (_jsxs(Table.Tr, { className: "intro-x", children: [_jsx(Table.Td, { className: "box w-2 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsx("div", { className: "flex", children: _jsx("small", { children: index + 1 }) }) }), _jsx(Table.Td, { className: "box w-80 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsxs("div", { children: [_jsx("small", { style: { color: "#3d96f5", fontWeight: "bold" }, children: item.author_name }), _jsx("br", {}), _jsxs("small", { children: [_jsx("b", { children: "Department :" }), item.department] }), ", ", _jsxs("small", { children: [_jsx("b", { children: "Institue/Colleage :" }), item.institue_college, " "] }), _jsx("br", {}), _jsxs("small", { children: [_jsx("b", { children: "Universities :" }), item.university_name_1] }), _jsx("br", {}), _jsxs("small", { children: [_jsx("b", { children: "Country :" }), item.country] }), _jsx("br", {}), _jsx("small", { children: _jsx("b", { children: "Pointing to Affiliation ->" }) }), item.anchor_ids.length === 0 && item.is_anchor_id_required_at_affiliation === false && _jsx(_Fragment, { children: _jsx("small", { children: _jsx("span", { style: { color: 'red' }, children: "Anchor Ids are not assigned!" }) }) }), item.anchor_ids.length > 0 && item.is_anchor_id_required_at_affiliation === true && (_jsx("small", { children: _jsx("span", { children: item.anchor_ids.map((it, ind) => (_jsxs(React.Fragment, { children: [ind + 1, ind < item.anchor_ids.length - 1 && ', '] }, index))) }) })), _jsx("br", {}), _jsxs("small", { children: [_jsx("b", { children: "Is Equal Contributor  ->" }), item.is_equal_cotributor] }), _jsx("br", {}), item.is_anchor_id_required_at_affiliation === true && _jsx(Link, { to: "/set-anchor-id", state: {
                                                                article_uuid: item.article_uuid,
                                                                journal_uuid: item.journal_uuid,
                                                                author_uuid: item.uuid,
                                                                author_name: item.author_name,
                                                                journal_name: item.journal_name,
                                                                article_title: item.article_title,
                                                                anchor_ids: item.anchor_ids
                                                            }, children: _jsx("small", { style: { color: "#3d96f5", fontWeight: "bold" }, children: "Set Anchorid's (Reset Anchorid's)" }) })] }) }), _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsxs("div", { children: [item.is_active === true && _jsxs("small", { style: { fontWeight: "bold", cursor: "pointer" }, children: [_jsx("span", { style: { color: 'green' }, onClick: () => updateShowHide(item.uuid, true), children: "Show" }), " / ", _jsx("span", { onClick: () => updateShowHide(item.uuid, false), children: "Hide" })] }), item.is_active === false && _jsxs("small", { style: { fontWeight: "bold", cursor: "pointer" }, children: [_jsx("span", { onClick: () => updateShowHide(item.uuid, true), children: "Show" }), " / ", _jsx("span", { style: { color: 'red' }, onClick: () => updateShowHide(item.uuid, false), children: "Hide" })] }), _jsx("br", {}), _jsx("small", { children: "Anchor Id required at affiliation?" }), " \u00A0 \u00A0", item.is_anchor_id_required_at_affiliation === false && _jsxs("small", { style: { fontWeight: "bold", cursor: "pointer" }, children: [_jsx("span", { onClick: () => updateIsAnchorIdRequiredYesNo(item.uuid, true), children: "Yes" }), " / ", _jsx("span", { style: { color: 'red' }, onClick: () => updateIsAnchorIdRequiredYesNo(item.uuid, false), children: "No" })] }), item.is_anchor_id_required_at_affiliation === true && _jsxs("small", { style: { fontWeight: "bold", cursor: "pointer" }, children: [_jsx("span", { onClick: () => updateIsAnchorIdRequiredYesNo(item.uuid, true), style: { color: 'green' }, children: "Yes" }), " / ", _jsx("span", { onClick: () => updateIsAnchorIdRequiredYesNo(item.uuid, false), children: "No" })] })] }) }), _jsx(Table.Td, { className: "box w-20 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.author_type.substring(0, 1).toUpperCase() + item.author_type.substring(1) }), _jsx(Table.Td, { className: "box w-20 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsx("div", { className: "flex", children: _jsx("small", { children: moment(item.createdAt).format("DD/MM/YYYY") }) }) }), _jsx(Table.Td, { className: clsx([
                                                    "box w-16 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600",
                                                    "before:absolute before:inset-y-0 before:left-0 before:my-auto before:block before:h-8 before:w-px before:bg-slate-200 before:dark:bg-darkmode-400",
                                                ]), children: _jsx("div", { className: "flex items-center justify-center", children: _jsx(Link, { className: "flex items-center mr-3", to: "/author-edit", state: item, children: _jsx(FiEdit, { color: "text-primary" }) }) }) })] }, index));
                                }), Array.isArray(authorListData) && authorListData.length === 0 && (_jsx(Table.Tr, { className: "intro-x", children: _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", colSpan: 8, children: _jsx("div", { className: "flex justify-center", children: 'Data Not Found......' }) }) })), !Array.isArray(authorListData) && (_jsx(Table.Tr, { className: "intro-x", children: _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", colSpan: 8, children: _jsx("div", { className: "flex justify-center", children: 'Data Not Found......' }) }) }))] })] }) }), _jsx("div", { className: "flex justify-end", children: _jsx("div", { className: "flex flex-wrap  items-center col-span-12 intro-y sm:flex-row sm:flex-nowrap", children: _jsxs("div", { className: "pagination", children: [_jsx("button", { className: "pagination-button", onClick: () => handlePageChange(currentPage - 1), disabled: currentPage === 1, children: _jsx(Lucide, { icon: "ChevronLeft", className: "w-4 h-4" }) }), currentPage > 1 && _jsx("span", { className: "pagination-ellipsis", children: "..." }), getPageNumbers().map((page) => (_jsx("button", { className: `pagination-button ${currentPage === page ? 'active' : ''}`, onClick: () => handlePageChange(page), children: page }, page))), currentPage < totalPages && _jsx("span", { className: "pagination-ellipsis", children: "..." }), _jsx("button", { className: "pagination-button", onClick: () => handlePageChange(currentPage + 1), disabled: currentPage === totalPages, children: _jsx(Lucide, { icon: "ChevronRight", className: "w-4 h-4 " }) })] }) }) }), _jsx(Dialog, { open: deleteConfirmationModal, onClose: () => {
                    setDeleteConfirmationModal(false);
                }, initialFocus: deleteButtonRef, children: _jsxs(Dialog.Panel, { children: [_jsxs("div", { className: "p-5 text-center", children: [_jsx(Lucide, { icon: "XCircle", className: "w-16 h-16 mx-auto mt-3 text-danger" }), _jsx("div", { className: "mt-5 text-3xl", children: "Are you sure?" }), _jsxs("div", { className: "mt-2 text-slate-500", children: ["Do you really want to delete these records? ", _jsx("br", {}), "This process cannot be undone."] })] }), _jsxs("div", { className: "px-5 pb-8 text-center", children: [_jsx(Button, { variant: "outline-secondary", type: "button", onClick: () => {
                                        setDeleteConfirmationModal(false);
                                    }, className: "w-24 mr-1", children: "Cancel" }), _jsx(Button, { variant: "danger", type: "button", className: "w-24", ref: deleteButtonRef, onClick: () => {
                                        setDeleteConfirmationModal(false);
                                        deleteItem();
                                    }, children: "Delete" })] })] }) })] }));
}
export default Main;
