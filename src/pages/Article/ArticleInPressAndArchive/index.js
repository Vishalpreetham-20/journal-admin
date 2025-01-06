import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { map } from "lodash";
import { useState, useRef, useEffect } from "react";
import Button from "@/components/Base/Button";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import { Dialog } from "@/components/Base/Headless";
import Table from "@/components/Base/Table";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { articlePressArchiveList } from "@/stores/articleInPressAndArchive/action";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import { FiEdit, FiUpload } from "react-icons/fi";
import { Base64 } from "@/utils/base64";
import moment from "moment";
import React from "react";
function Main() {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [search, setSearch] = useState("");
    const [deleteItemUUID, setDeleteItemUUID] = useState("");
    const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
    const deleteButtonRef = useRef(null);
    const dispatch = useDispatch();
    const articleListData = useSelector((state) => (state.articlePressArchive?.articlePressArchiveData != undefined) ? state.articlePressArchive?.articlePressArchiveData?.data : []);
    const totalItems = useSelector((state) => (state.articlePressArchive?.articlePressArchiveData != undefined) ? state.articlePressArchive?.articlePressArchiveData?.count : 0);
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const [expandedRow, setExpandedRow] = useState(null);
    const [journalData, setJournalData] = useState([]);
    const [journalUUID, setJournalUUID] = useState("");
    const month = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const [articleType, SetArticleType] = useState("inpress");
    const [articleInpress, setArticleInpress] = useState([]);
    const [articleMovetoMonths, setArticleMovetoMonths] = useState([]);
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
    useEffect(() => {
        dispatch(articlePressArchiveList(currentPage, itemsPerPage, search, journalUUID, articleType));
    }, [currentPage, itemsPerPage, search, journalUUID, articleType]);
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
                toastSuccess(data?.message);
                dispatch(articlePressArchiveList(currentPage, itemsPerPage, search, journalUUID, articleType));
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    const updateOrInsertArticle = (newArticle) => {
        setArticleInpress(prevArticles => {
            const { uuid } = newArticle;
            const index = prevArticles.findIndex(article => article.uuid === uuid);
            if (index !== -1) {
                // Update the existing article
                return prevArticles.map(article => article.uuid === uuid ? { ...article, ...newArticle } : article);
            }
            else {
                // Insert the new article
                return [...prevArticles, newArticle];
            }
        });
    };
    // Update or insert article in the months array
    const updateOrInsertArticleMonth = (newArticle) => {
        setArticleMovetoMonths(prevArticles => {
            const { uuid } = newArticle;
            const index = prevArticles.findIndex(article => article.uuid === uuid);
            if (index !== -1) {
                // Update the existing article
                return prevArticles.map(article => article.uuid === uuid ? { ...article, ...newArticle } : article);
            }
            else {
                // Insert the new article
                return [...prevArticles, newArticle];
            }
        });
    };
    // Handle checkbox change
    const handleCheckboxChange = async (e, uuid, fieldname) => {
        const isChecked = e.target.checked;
        if (fieldname === "updateArticleMovetoMonths") {
            try {
                let payload = [];
                if (fieldname == "updateArticleMovetoMonths") {
                    payload = [{ uuid, is_move_to_months: isChecked }];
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
                toastSuccess(data?.message);
                dispatch(articlePressArchiveList(currentPage, itemsPerPage, search, journalUUID, articleType));
            }
            catch (error) {
                toastFailed(error.message);
            }
            // updateOrInsertArticleMonth({ uuid, is_move_to_months: isChecked });
            // console.log("Count of true in articleMovetoMonths:", articleMovetoMonths.filter(article => article.is_move_to_months).length);
        }
        if (fieldname === "updateArticleinpress") {
            try {
                let payload = [];
                if (fieldname == "updateArticleinpress") {
                    payload = [{ uuid, is_move_to_articleinpress: isChecked }];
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
                toastSuccess(data?.message);
                dispatch(articlePressArchiveList(currentPage, itemsPerPage, search, journalUUID, articleType));
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    const handleCheckboxCurrentIssue = async (e, uuid) => {
        const isChecked = e.target.checked;
        try {
            let payload = {
                is_current_issue_highlight: isChecked,
                uuid: uuid
            };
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
            toastSuccess(data?.message);
            dispatch(articlePressArchiveList(currentPage, itemsPerPage, search, journalUUID, articleType));
        }
        catch (error) {
            toastFailed(error.message);
        }
    };
    // children: [" [Full text Should be completed/ ", _jsx("br", {}), "Article count should be >=5]"]
    return (_jsxs(_Fragment, {
        children: [_jsx("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: _jsx("h2", { className: "mr-auto text-base font-medium", children: "Articles List in Press & Archive" }) }), _jsxs("div", {
            className: "flex flex-wrap justify-between col-span-12 mt-2 mr-5 ml-5 intro-y sm:flex-nowrap", children: [_jsxs(FormSelect, { className: "w-20 mt-3 !box sm:mt-0", value: itemsPerPage, onChange: handleSelectChange, children: [_jsx("option", { value: 10, children: "10" }), _jsx("option", { value: 25, children: "25" }), _jsx("option", { value: 35, children: "35" }), _jsx("option", { value: 50, children: "50" })] }), _jsxs(FormSelect, {
                formSelectSize: "sm", className: "w-200 mt-3 !box sm:mt-0", "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                    setJournalUUID(event.target.value);
                }, children: [_jsx("option", { value: "", children: "Select Journal " }), _jsx("option", { value: "", children: "All" }), journalData.map((item) => (_jsx("option", { value: item.uuid, children: item.journal_name }, item.uuid)))]
            }), _jsx("h1", { children: "Article Type" }), _jsxs(FormSelect, {
                formSelectSize: "sm", className: "w-200 mt-3 !box sm:mt-0", "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                    SetArticleType(event.target.value);
                }, children: [_jsx("option", { value: "inpress", selected: (articleType === 'inpress') ? true : false, children: "In-Press" }), _jsx("option", { value: "archive", selected: (articleType === 'archive') ? true : false, children: "Archive" })]
            }), _jsx("div", { className: "w-full mt-3 sm:w-auto sm:mt-0 sm:ml-auto md:ml-0", children: _jsxs("div", { className: "relative w-56 text-slate-500", children: [_jsx(FormInput, { type: "text", className: "w-56 pr-10 !box", placeholder: "Search...", value: search, onChange: handleInputChange }), _jsx(Lucide, { icon: "Search", className: "absolute inset-y-0 right-0 w-4 h-4 my-auto mr-3" })] }) })]
        }), _jsx("div", { className: "col-span-12 overflow-auto intro-y lg:overflow-visible", style: { width: '100%', overflowX: 'auto' }, children: _jsxs(Table, { className: "border-separate overflow-auto border-spacing-y-[10px] -mt-2", style: { backgroundColor: 'white', padding: 10 }, children: [articleListData !== undefined && map(articleListData, (item, index) => (_jsxs(React.Fragment, { children: [_jsx("thead", { children: _jsx("tr", { style: { borderBottom: '1px solid #ddd' }, children: _jsxs("td", { colSpan: 3, children: ["Volume ", (item.volume_issue.length > 0) ? item.volume_issue[0].volume : "", " , Issue ", (item.volume_issue.length > 0) ? item.volume_issue[0].issue : ""] }) }) }), _jsx("tbody", { children: _jsxs("tr", { style: { borderBottom: '1px solid #ddd', backgroundColor: "#DCDCDC" }, children: [_jsx("td", { style: { borderRight: '1px solid #ddd', padding: '8px' }, children: index + 1 }), _jsxs("td", { style: { borderRight: '1px solid #ddd', padding: '8px' }, children: [_jsx("h4", { style: { color: '#000000' }, children: item.journal_name }), _jsx("small", { style: { color: '#0000FF' }, children: item.article_title }), _jsx("br", {}), "Article Type: ", item.article_types[0].name, " ", _jsx("br", {}), "Author(s): ", item.author_name, " ", _jsx("br", {}), _jsx("a", { href: `/articles-add-doi?article=${Base64.encode(JSON.stringify({ _id: item._id, journal_uuid: item.journal_uuid, article_title: item.article_title, doi: item.doi, uuid: item.uuid }))}`, target: "_blank", rel: "noopener noreferrer", children: _jsx(Button, { variant: "danger", children: "ADD DOI >>" }) }), "DOI : ", item.doi, _jsx("br", {}), _jsxs("small", { children: ["Article Published date: ", moment(item.published_date).format("DD/MM/YYYY")] }), " \u2223", _jsxs("small", { children: ["Page Num ", item.start_page_number, " - ", item.end_page_number] }), " \u2223", _jsxs("small", { children: ["Old Article id: ", item.article_old_id || '0'] }), _jsx("table", { style: { borderCollapse: 'collapse', border: '1px solid black' }, children: _jsx("tbody", { children: _jsxs("tr", { children: [_jsx("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: _jsxs(Link, { to: "", children: ["Abstract \u00A0", _jsx("span", { style: { color: 'green' }, children: "\u2714" })] }) }), _jsx("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: _jsxs(Link, { to: "/html-preview", state: item, children: ["HTML \u00A0", _jsx("span", { style: { color: 'green' }, children: "\u2714" })] }) }), _jsxs("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: [item.pdf && _jsxs("a", { href: item.pdf_url, target: "_blank", rel: "noopener noreferrer", style: { textDecoration: 'none', color: 'inherit' }, children: ["PDF \u00A0", _jsx("span", { style: { color: 'green' }, children: "\u2714" })] }), !item.pdf && _jsxs(Link, { to: "", children: ["PDF \u00A0", _jsx("span", { style: { color: 'red' }, children: "\u2716" })] })] }), _jsx("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: _jsx(Link, { to: "/upload-pdf", state: item, children: _jsxs("span", { style: { display: 'flex' }, children: ["Upload PDF ", _jsx(FiUpload, { color: "" })] }) }) }), item.authors.length > 0 && _jsx("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: _jsxs("a", { href: `/author-list?data=${encodeURIComponent(btoa(JSON.stringify({ article_uuid: item.uuid, journal_uuid: item.journal_uuid })))}`, target: "_blank", rel: "noopener noreferrer", children: ["Authors \u00A0", _jsx("span", { style: { color: 'green' }, children: "\u2714" })] }) }), item.authors.length <= 0 && _jsx("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: _jsxs("a", { href: `/author-list?data=${encodeURIComponent(btoa(JSON.stringify({ article_uuid: item.uuid, journal_uuid: item.journal_uuid })))}`, target: "_blank", rel: "noopener noreferrer", children: ["Authors \u00A0", _jsx("span", { style: { color: 'red' }, children: "\u2716" })] }) }), item.fulltexts.length > 0 && _jsx("th", { style: { padding: '5px' }, children: _jsxs("a", { href: `/full-text?data=${encodeURIComponent(btoa(JSON.stringify({ article_uuid: item.uuid, journal_uuid: item.journal_uuid })))}`, target: "_blank", rel: "noopener noreferrer", children: ["Fulltext Content \u00A0", _jsx("span", { style: { color: 'green' }, children: "\u2714" })] }) }), item.fulltexts.length <= 0 && _jsx("th", { style: { padding: '5px' }, children: _jsxs("a", { href: `/full-text?data=${encodeURIComponent(btoa(JSON.stringify({ article_uuid: item.uuid, journal_uuid: item.journal_uuid })))}`, target: "_blank", rel: "noopener noreferrer", children: ["Fulltext Content \u00A0", _jsx("span", { style: { color: 'red' }, children: "\u2716" })] }) })] }) }) }), _jsx("table", { style: { borderCollapse: 'collapse', border: '1px solid black' }, children: _jsx("tbody", { children: _jsxs("tr", { children: [_jsx("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: _jsx(Link, { to: "/new-format", state: { article_uuid: item.uuid, journal_uuid: item.journal_uuid }, children: "Is Converted into new format" }) }), _jsxs("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: [item.is_converted_into_new_format && _jsxs(_Fragment, { children: ["Yes \u00A0", _jsx("span", { style: { color: 'green' }, children: "\u2714" })] }), !item.is_converted_into_new_format && _jsxs(_Fragment, { children: ["No \u00A0", _jsx("span", { style: { color: 'red' }, children: "\u2716" })] })] }), _jsx("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: _jsx(Link, { to: "/qc-approval", state: { article_uuid: item.uuid, journal_uuid: item.journal_uuid }, children: "QC Approval" }) }), _jsxs("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: [item.is_qc_approval && _jsxs(_Fragment, { children: ["Yes \u00A0", _jsx("span", { style: { color: 'green' }, children: "\u2714" })] }), !item.is_qc_approval && _jsxs(_Fragment, { children: ["No \u00A0", _jsx("span", { style: { color: 'red' }, children: "\u2716" })] })] }), _jsx("th", { style: { borderRight: '1px solid black', padding: '5px' }, children: _jsx(Link, { to: "/remarks", state: { article_uuid: item.uuid, journal_uuid: item.journal_uuid }, children: "Remarks" }) })] }) }) })] }), _jsxs("td", { style: { padding: '8px' }, children: [item.fulltexts.length > 0 && _jsxs("div", { className: "flex items-center", children: [_jsx("input", { id: `move-to-months-${item.uuid}`, type: "checkbox", checked: item.is_move_to_months === true, onChange: (e) => handleCheckboxChange(e, item.uuid, 'updateArticleMovetoMonths'), value: "", className: "w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" }, item.uuid), _jsx("label", { htmlFor: "checked-checkbox", className: "ms-2 text-sm ", children: _jsxs("small", { style: { color: "#d68910" }, children: ["(", month[Number(item.month)], "-", item.year, ") Move to Months"] }) })] }), item.fulltexts.length > 0 && _jsxs("div", { className: "flex items-center", children: [_jsx("input", { id: `move-to-articleinpress-${item.uuid}`, checked: item.is_move_to_articleinpress === true, onChange: (e) => handleCheckboxChange(e, item.uuid, 'updateArticleinpress'), type: "checkbox", value: "", className: "w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" }, item._id), _jsx("label", { htmlFor: "checked-checkbox", className: "ms-2 text-sm ", children: _jsx("small", { style: { color: "#196f3d" }, children: "Move to Articleinpress" }) })] }), _jsxs(Link, { className: "flex items-center mr-3", to: "/article-edit", state: item, children: [_jsx(FiEdit, { color: "#0000FF", className: "mr-2" }), "\u00A0", _jsx("small", { style: { color: "#0000FF" }, children: "Edit article" })] }), _jsx("br", {}), _jsxs("div", { className: "flex items-center", children: [_jsx("input", { id: `current-issue-highlight-${item.uuid}`, type: "checkbox", checked: item.is_current_issue_highlight === true, onChange: (e) => handleCheckboxCurrentIssue(e, item.uuid), value: "", className: "w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" }, item.uuid), _jsx("label", { htmlFor: "checked-checkbox", className: "ms-2 text-sm ", children: _jsx("small", { style: { color: "#0e6655" }, children: "current issue highlight" }) })] }), _jsxs("small", { style: { color: "#c0392b" } })] })] }) })] }, index))), articleListData == undefined || articleListData.length == 0 && _jsx("center", { children: "No Record Found" })] }) }), _jsx("div", { className: "flex justify-end", children: _jsx("div", { className: "flex flex-wrap  items-center col-span-12 intro-y sm:flex-row sm:flex-nowrap", children: _jsxs("div", { className: "pagination", children: [_jsx("button", { className: "pagination-button", onClick: () => handlePageChange(currentPage - 1), disabled: currentPage === 1, children: _jsx(Lucide, { icon: "ChevronLeft", className: "w-4 h-4" }) }), currentPage > 1 && _jsx("span", { className: "pagination-ellipsis", children: "..." }), getPageNumbers().map((page) => (_jsx("button", { className: `pagination-button ${currentPage === page ? 'active' : ''}`, onClick: () => handlePageChange(page), children: page }, page))), currentPage < totalPages && _jsx("span", { className: "pagination-ellipsis", children: "..." }), _jsx("button", { className: "pagination-button", onClick: () => handlePageChange(currentPage + 1), disabled: currentPage === totalPages, children: _jsx(Lucide, { icon: "ChevronRight", className: "w-4 h-4 " }) })] }) }) }), _jsx(Dialog, {
            open: deleteConfirmationModal, onClose: () => {
                setDeleteConfirmationModal(false);
            }, initialFocus: deleteButtonRef, children: _jsxs(Dialog.Panel, {
                children: [_jsxs("div", { className: "p-5 text-center", children: [_jsx(Lucide, { icon: "XCircle", className: "w-16 h-16 mx-auto mt-3 text-danger" }), _jsx("div", { className: "mt-5 text-3xl", children: "Are you sure?" }), _jsxs("div", { className: "mt-2 text-slate-500", children: ["Do you really want to delete these records? ", _jsx("br", {}), "This process cannot be undone."] })] }), _jsxs("div", {
                    className: "px-5 pb-8 text-center", children: [_jsx(Button, {
                        variant: "outline-secondary", type: "button", onClick: () => {
                            setDeleteConfirmationModal(false);
                        }, className: "w-24 mr-1", children: "Cancel"
                    }), _jsx(Button, {
                        variant: "danger", type: "button", className: "w-24", ref: deleteButtonRef, onClick: () => {
                            setDeleteConfirmationModal(false);
                            deleteItem();
                        }, children: "Delete"
                    })]
                })]
            })
        })]
    }));
}
export default Main;
