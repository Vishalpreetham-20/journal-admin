import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { map } from "lodash";
import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import Button from "@/components/Base/Button";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import { Dialog } from "@/components/Base/Headless";
import Table from "@/components/Base/Table";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { journalList } from "@/stores/journals/actions";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import { FiChevronDown, FiChevronUp, FiEdit } from "react-icons/fi";
import { Base64 } from "@/utils/base64";
function Main() {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [search, setSearch] = useState("");
    const [deleteItemUUID, setDeleteItemUUID] = useState("");
    const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
    const deleteButtonRef = useRef(null);
    const dispatch = useDispatch();
    const journalListData = useSelector((state) => (state.journals?.journalData != undefined) ? state.journals?.journalData?.data : []);
    const totalItems = useSelector((state) => (state.journals?.journalData != undefined) ? state.journals?.journalData?.count : 0);
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const [expandedRow, setExpandedRow] = useState(null);
    const [isExpandedRow, setIsExpandedRow] = useState(false);
    const [journalClassificationData, setJournalClassificationData] = useState([]);
    const [classificationUUID, setClassificationUUID] = useState("");
    useEffect(() => {
        const journalList = async () => {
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
    useEffect(() => {
        dispatch(journalList(currentPage, itemsPerPage, search, classificationUUID));
    }, [currentPage, itemsPerPage, search, classificationUUID]);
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
                toastSuccess(data?.message);
                dispatch(journalList(currentPage, itemsPerPage, search, classificationUUID));
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    const toggleExpandedRow = (index) => {
        setExpandedRow(index === expandedRow ? null : index);
    };
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Journals" }), _jsx(Link, { to: "/journal-add", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "Plus" }) }) })] }), _jsxs("div", { className: "flex flex-wrap justify-between col-span-12 mt-2 mr-5 ml-5 intro-y sm:flex-nowrap", children: [_jsxs(FormSelect, { className: "w-20 mt-3 !box sm:mt-0", value: itemsPerPage, onChange: handleSelectChange, children: [_jsx("option", { value: 10, children: "10" }), _jsx("option", { value: 25, children: "25" }), _jsx("option", { value: 35, children: "35" }), _jsx("option", { value: 50, children: "50" })] }), _jsxs(FormSelect, { formSelectSize: "sm", className: "w-200 mt-3 !box sm:mt-0", "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                            setClassificationUUID(event.target.value);
                        }, children: [_jsx("option", { value: "", children: "Select Journal Classification" }), _jsx("option", { value: "", children: "All" }), journalClassificationData.map((item) => (_jsx("option", { value: item.uuid, children: item.name }, item.uuid)))] }), _jsx("div", { className: "w-full mt-3 sm:w-auto sm:mt-0 sm:ml-auto md:ml-0", children: _jsxs("div", { className: "relative w-56 text-slate-500", children: [_jsx(FormInput, { type: "text", className: "w-56 pr-10 !box", placeholder: "Search...", value: search, onChange: handleInputChange }), _jsx(Lucide, { icon: "Search", className: "absolute inset-y-0 right-0 w-4 h-4 my-auto mr-3" })] }) })] }), _jsx("div", { className: "col-span-12 overflow-auto intro-y lg:overflow-visible", style: { width: '100%', overflowX: 'auto' }, children: _jsxs(Table, { className: "border-spacing-y-[10px] border-separate -mt-2", children: [_jsx(Table.Thead, { children: _jsxs(Table.Tr, { children: [_jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Sr. No." }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Journal Classification Name" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Journal Name" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Logo" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "ISSN" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "is open Access" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "Wahtsapp No." }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "Status" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "ACTIONS" })] }) }), _jsxs(Table.Tbody, { children: [map(journalListData, (item, index) => {
                                    return (_jsxs(Table.Tr, { className: "intro-x", children: [_jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsx("div", { className: "flex", children: _jsx("small", { children: index + 1 }) }) }), _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsx("div", { className: "flex", children: _jsx("small", { children: item.journal_classifications_name }) }) }), _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsx("div", { className: "flex", children: _jsx("small", { children: item.journal_name }) }) }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsx("img", { src: item.image_url, alt: "logo", crossOrigin: "anonymous", style: {
                                                        width: '100px',
                                                        height: '100px',
                                                        objectFit: 'contain',
                                                        transition: 'transform 0.3s ease',
                                                    } }) }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsx("small", { children: item.issn }) }), _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsxs("div", { className: clsx([
                                                        "flex items-center justify-center",
                                                    ]), children: [_jsx("div", { style: {
                                                                width: "10px",
                                                                height: "10px",
                                                                borderRadius: "50%",
                                                                marginRight: "10px",
                                                                backgroundColor: (item.is_open_access) ? "green" : "red"
                                                            } }), _jsx("small", { children: item.is_open_access ? "YES" : "NO" })] }) }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsx("small", { children: item.whatsapp_number }) }), _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsxs("div", { className: clsx([
                                                        "flex items-center justify-center",
                                                    ]), children: [_jsx("div", { style: {
                                                                width: "10px",
                                                                height: "10px",
                                                                borderRadius: "50%",
                                                                marginRight: "10px",
                                                                backgroundColor: (item.is_active) ? "green" : "red"
                                                            } }), _jsx("small", { children: item.is_active ? "Active" : "Inactive" })] }) }), _jsxs(Table.Td, { className: clsx([
                                                    "box w-56 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600",
                                                    "before:absolute before:inset-y-0 before:left-0 before:my-auto before:block before:h-8 before:w-px before:bg-slate-200 before:dark:bg-darkmode-400",
                                                ]), children: [_jsxs("div", { className: "flex items-center justify-center", children: [_jsx(Link, { className: "flex items-center mr-3", to: "/journal-edit", state: item, children: _jsx(FiEdit, { color: "text-primary" }) }), _jsx("a", { className: "flex items-center text-danger", href: "#", onClick: (event) => {
                                                                    setDeleteItemUUID("");
                                                                    event.preventDefault();
                                                                    setDeleteConfirmationModal(true);
                                                                    setDeleteItemUUID(item.uuid);
                                                                }, children: _jsx(Lucide, { icon: "Trash2", className: "w-4 h-4 mr-1" }) }), _jsx("span", { style: { marginLeft: "1rem" }, onClick: () => toggleExpandedRow(index), children: expandedRow === index ? (_jsx(FiChevronUp, {})) : (_jsx(FiChevronDown, {})) })] }), expandedRow === index && (_jsxs("div", { style: { alignItems: 'start' }, children: [_jsx("hr", { className: "mt-2 mb-2" }), _jsxs("div", { className: "flex items-center justify-between w-full", children: [_jsx("small", { children: "Home Page" }), _jsx("a", { href: `/journal-home-add?journalUUID=${Base64.encode(JSON.stringify({ uuid: item.uuid, journal_name: item.journal_name }))}`, target: "_blank", rel: "noopener noreferrer", children: _jsx(FiEdit, { style: { color: 'blue' } }) })] }), _jsx("hr", { className: "mt-2 mb-2" }), _jsxs("div", { className: "flex items-center justify-between w-full", children: [_jsx("small", { children: "Journal Editorial Panel" }), _jsx("a", { href: `/journal-editoral-panel-add?journalUUID=${Base64.encode(JSON.stringify({ uuid: item.uuid, journal_name: item.journal_name }))}`, target: "_blank", rel: "noopener noreferrer", children: _jsx(FiEdit, { style: { color: 'blue' } }) })] }), _jsx("hr", { className: "mt-2 mb-2" }), _jsxs("div", { className: "flex items-center justify-between w-full", children: [_jsx("small", { children: "Instructions for Authors" }), _jsx("a", { href: `/journal-instruction-author?journalUUID=${Base64.encode(JSON.stringify({ uuid: item.uuid, journal_name: item.journal_name }))}`, target: "_blank", rel: "noopener noreferrer", children: _jsx(FiEdit, { style: { color: 'blue' } }) })] }), _jsx("hr", { className: "mt-2 mb-2" }), _jsxs("div", { className: "flex items-center justify-between w-full", children: [_jsx("small", { children: "Submit Manuscript" }), _jsx("a", { href: `/journal-manuscript-add?journalUUID=${Base64.encode(JSON.stringify({ uuid: item.uuid, journal_name: item.journal_name }))}`, target: "_blank", rel: "noopener noreferrer", children: _jsx(FiEdit, { style: { color: 'blue' } }) })] }), _jsx("hr", { className: "mt-2 mb-2" }), _jsxs("div", { className: "flex items-center justify-between w-full", children: [_jsx("small", { children: "Aims And Scope" }), _jsx("a", { href: `/journal-aims-and-scope?journalUUID=${Base64.encode(JSON.stringify({ uuid: item.uuid, journal_name: item.journal_name }))}`, target: "_blank", rel: "noopener noreferrer", children: _jsx(FiEdit, { style: { color: 'blue' } }) })] }), _jsx("hr", { className: "mt-2 mb-2" }), _jsxs("div", { className: "flex items-center justify-between w-full", children: [_jsx("small", { children: "Special Issues" }), _jsx("a", { href: `/journal-special-issue-add?journalUUID=${Base64.encode(JSON.stringify({ uuid: item.uuid, journal_name: item.journal_name }))}`, target: "_blank", rel: "noopener noreferrer", children: _jsx(FiEdit, { style: { color: 'blue' } }) })] }), _jsx("hr", { className: "mt-2 mb-2" }), _jsxs("div", { className: "flex items-center justify-between w-full", children: [_jsx("small", { children: "Contact" }), _jsx("a", { href: `/journal-contact-add?journalUUID=${Base64.encode(JSON.stringify({ uuid: item.uuid, journal_name: item.journal_name }))}`, target: "_blank", rel: "noopener noreferrer", children: _jsx(FiEdit, { style: { color: 'blue' } }) })] })] }))] })] }, index));
                                }), Array.isArray(journalListData) && journalListData.length === 0 && (_jsx(Table.Tr, { className: "intro-x", children: _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", colSpan: 8, children: _jsx("div", { className: "flex justify-center", children: 'Data Not Found......' }) }) })), !Array.isArray(journalListData) && (_jsx(Table.Tr, { className: "intro-x", children: _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", colSpan: 8, children: _jsx("div", { className: "flex justify-center", children: 'Data Not Found......' }) }) }))] })] }) }), _jsx("div", { className: "flex justify-end", children: _jsx("div", { className: "flex flex-wrap  items-center col-span-12 intro-y sm:flex-row sm:flex-nowrap", children: _jsxs("div", { className: "pagination", children: [_jsx("button", { className: "pagination-button", onClick: () => handlePageChange(currentPage - 1), disabled: currentPage === 1, children: _jsx(Lucide, { icon: "ChevronLeft", className: "w-4 h-4" }) }), currentPage > 1 && _jsx("span", { className: "pagination-ellipsis", children: "..." }), getPageNumbers().map((page) => (_jsx("button", { className: `pagination-button ${currentPage === page ? 'active' : ''}`, onClick: () => handlePageChange(page), children: page }, page))), currentPage < totalPages && _jsx("span", { className: "pagination-ellipsis", children: "..." }), _jsx("button", { className: "pagination-button", onClick: () => handlePageChange(currentPage + 1), disabled: currentPage === totalPages, children: _jsx(Lucide, { icon: "ChevronRight", className: "w-4 h-4 " }) })] }) }) }), _jsx(Dialog, { open: deleteConfirmationModal, onClose: () => {
                    setDeleteConfirmationModal(false);
                }, initialFocus: deleteButtonRef, children: _jsxs(Dialog.Panel, { children: [_jsxs("div", { className: "p-5 text-center", children: [_jsx(Lucide, { icon: "XCircle", className: "w-16 h-16 mx-auto mt-3 text-danger" }), _jsx("div", { className: "mt-5 text-3xl", children: "Are you sure?" }), _jsxs("div", { className: "mt-2 text-slate-500", children: ["Do you really want to delete these records? ", _jsx("br", {}), "This process cannot be undone."] })] }), _jsxs("div", { className: "px-5 pb-8 text-center", children: [_jsx(Button, { variant: "outline-secondary", type: "button", onClick: () => {
                                        setDeleteConfirmationModal(false);
                                    }, className: "w-24 mr-1", children: "Cancel" }), _jsx(Button, { variant: "danger", type: "button", className: "w-24", ref: deleteButtonRef, onClick: () => {
                                        setDeleteConfirmationModal(false);
                                        deleteItem();
                                    }, children: "Delete" })] })] }) })] }));
}
export default Main;
