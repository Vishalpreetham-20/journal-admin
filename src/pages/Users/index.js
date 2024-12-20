import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { map } from "lodash";
import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import Button from "@/components/Base/Button";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import { Dialog } from "@/components/Base/Headless";
import Table from "@/components/Base/Table";
import { useDispatch, useSelector } from 'react-redux';
import { userList } from "@/stores/users/action";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import moment from "moment";
function Main() {
    const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
    const deleteButtonRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [search, setSearch] = useState("");
    const [deleteItemUUID, setDeleteItemUUID] = useState("");
    const dispatch = useDispatch();
    const userListData = useSelector((state) => (state.user?.userData != undefined) ? state.user?.userData?.data : []);
    const totalItems = useSelector((state) => (state.user?.userData != undefined) ? state.user?.userData?.count : 0);
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const [userType, setUserType] = useState("");
    const userTypeData = [{
            key: "Admin",
            value: 'admin'
        }, {
            key: "Author",
            value: 'author'
        }, {
            key: "Editor",
            value: 'editor'
        }, {
            key: "Reviewer",
            value: "reviewer"
        }, {
            key: "Publisher",
            value: 'publisher'
        }];
    // Handle page change
    const handlePageChange = (page) => {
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
            }
            else {
                startPage = Math.max(1, totalPages - maxPageLinks + 1);
            }
        }
        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }
        return pageNumbers;
    };
    useEffect(() => {
        dispatch(userList(currentPage, itemsPerPage, search, userType));
    }, [currentPage, itemsPerPage, search, userType]);
    const deleteItem = async () => {
        if (deleteItemUUID !== "") {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/allPageDelete/${deleteItemUUID}`, {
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
                dispatch(userList(currentPage, itemsPerPage, search, userType));
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    const handleSelectChange = (event) => {
        setItemsPerPage(parseInt(event.target.value, 10));
    };
    const handleInputChange = (event) => {
        setSearch(event.target.value);
    };
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: _jsx("h2", { className: "mr-auto text-base font-medium", children: "All User List" }) }), _jsxs("div", { className: "flex flex-wrap justify-between col-span-12 mt-2 mr-5 ml-5 intro-y sm:flex-nowrap", children: [_jsxs(FormSelect, { className: "w-20 mt-3 !box sm:mt-0", value: itemsPerPage, onChange: handleSelectChange, children: [_jsx("option", { value: 10, children: "10" }), _jsx("option", { value: 25, children: "25" }), _jsx("option", { value: 35, children: "35" }), _jsx("option", { value: 50, children: "50" })] }), _jsxs(FormSelect, { className: "w-200 mt-3 !box sm:mt-0", value: userType, onChange: (event) => setUserType(event.target.value), children: [_jsx("option", { value: "", children: " Select User Type" }), _jsx("option", { value: "", children: " All" }), map(userTypeData, (item, index) => (_jsx("option", { value: item.value, children: item.key })))] }), _jsx("div", { className: "w-full mt-3 sm:w-auto sm:mt-0 sm:ml-auto md:ml-0", children: _jsxs("div", { className: "relative w-56 text-slate-500", children: [_jsx(FormInput, { type: "text", className: "w-56 pr-10 !box", placeholder: "Search...", value: search, onChange: handleInputChange }), _jsx(Lucide, { icon: "Search", className: "absolute inset-y-0 right-0 w-4 h-4 my-auto mr-3" })] }) })] }), _jsx("div", { className: "col-span-12 overflow-auto intro-y lg:overflow-visible", style: { width: '100%', overflowX: 'auto' }, children: _jsxs(Table, { className: "border-spacing-y-[10px] border-separate -mt-2", children: [_jsx(Table.Thead, { children: _jsxs(Table.Tr, { children: [_jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Sr No." }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Full Name" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Email" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Alternate Email" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Country" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Mobile" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Role" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Username" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap", children: "Password" }), _jsx(Table.Th, { className: "border-b-0 whitespace-nowrap w-200", children: "Last Update" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "STATUS" }), _jsx(Table.Th, { className: "text-center border-b-0 whitespace-nowrap", children: "ACTIONS" })] }) }), _jsxs(Table.Tbody, { children: [map(userListData, (item, index) => (_jsxs(Table.Tr, { className: "intro-x", children: [_jsx(Table.Td, { className: "box w-10 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: index + 1 }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.full_name }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.email }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.alternate_email }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.country }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.mobile }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.role }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.username }), _jsx(Table.Td, { className: "box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: item.password_plain_text }), _jsx(Table.Td, { className: "w-400 box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: moment(item.updatedAt).format('DD-MMMM-YYYY hh:mm:ss A') }), _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", children: _jsxs("div", { className: clsx([
                                                    "flex items-center justify-center",
                                                ]), children: [_jsx("div", { style: {
                                                            width: "10px",
                                                            height: "10px",
                                                            borderRadius: "50%",
                                                            marginRight: "10px",
                                                            backgroundColor: (item.is_active) ? "green" : "red"
                                                        } }), item.is_active ? "Active" : "Inactive"] }) }), _jsx(Table.Td, { className: clsx([
                                                "box w-56 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600",
                                                "before:absolute before:inset-y-0 before:left-0 before:my-auto before:block before:h-8 before:w-px before:bg-slate-200 before:dark:bg-darkmode-400",
                                            ]) })] }, index))), Array.isArray(userListData) && userListData.length === 0 && (_jsx(Table.Tr, { className: "intro-x", children: _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", colSpan: 11, children: _jsx("div", { className: "flex justify-center", children: 'Data Not Found......' }) }) })), !Array.isArray(userListData) && (_jsx(Table.Tr, { className: "intro-x", children: _jsx(Table.Td, { className: "box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600", colSpan: 11, children: _jsx("div", { className: "flex justify-center", children: 'Data Not Found......' }) }) }))] })] }) }), _jsx("div", { className: "flex justify-end", children: _jsx("div", { className: "flex flex-wrap  items-center col-span-12 intro-y sm:flex-row sm:flex-nowrap", children: _jsxs("div", { className: "pagination", children: [_jsx("button", { className: "pagination-button", onClick: () => handlePageChange(currentPage - 1), disabled: currentPage === 1, children: _jsx(Lucide, { icon: "ChevronLeft", className: "w-4 h-4" }) }), currentPage > 1 && _jsx("span", { className: "pagination-ellipsis", children: "..." }), getPageNumbers().map((page) => (_jsx("button", { className: `pagination-button ${currentPage === page ? 'active' : ''}`, onClick: () => handlePageChange(page), children: page }, page))), currentPage < totalPages && _jsx("span", { className: "pagination-ellipsis", children: "..." }), _jsx("button", { className: "pagination-button", onClick: () => handlePageChange(currentPage + 1), disabled: currentPage === totalPages, children: _jsx(Lucide, { icon: "ChevronRight", className: "w-4 h-4 " }) })] }) }) }), _jsx(Dialog, { open: deleteConfirmationModal, onClose: () => {
                    setDeleteConfirmationModal(false);
                }, initialFocus: deleteButtonRef, children: _jsxs(Dialog.Panel, { children: [_jsxs("div", { className: "p-5 text-center", children: [_jsx(Lucide, { icon: "XCircle", className: "w-16 h-16 mx-auto mt-3 text-danger" }), _jsx("div", { className: "mt-5 text-3xl", children: "Are you sure?" }), _jsxs("div", { className: "mt-2 text-slate-500", children: ["Do you really want to delete these records? ", _jsx("br", {}), "This process cannot be undone."] })] }), _jsxs("div", { className: "px-5 pb-8 text-center", children: [_jsx(Button, { variant: "outline-secondary", type: "button", onClick: () => {
                                        setDeleteConfirmationModal(false);
                                    }, className: "w-24 mr-1", children: "Cancel" }), _jsx(Button, { variant: "danger", type: "button", className: "w-24", ref: deleteButtonRef, onClick: () => {
                                        setDeleteConfirmationModal(false);
                                        deleteItem();
                                    }, children: "Delete" })] })] }) })] }));
}
export default Main;
