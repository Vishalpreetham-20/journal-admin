import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, FormSelect, FormTextarea, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import ImageUploader from "react-image-upload";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import { useState, useEffect } from "react";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import "@/styles/custom.css";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [journalData, setJournalData] = useState([]);
    const [phone, setPhone] = useState("");
    const [abstractData, setAbstractData] = useState('');
    const [journalId, setJournalId] = useState("undefined");
    const [volumeIssueData, setVolumeIssueData] = useState([]);
    const [articleTypeData, setArticleTypeData] = useState([]);
    const [journalHightLightData, setJournalHighlightData] = useState([]);
    const articlesEditData = location.state;
    const [slug, setSlug] = useState("");
    const slugify = (text) => {
        return text
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-')
            .replace(/--+/g, '-')
            .replace(/^-|-$/g, '');
    };
    const slugGenerate = (event) => {
        setSlug(slugify(event.target.value));
        setValue('slug', slug);
    };
    const months = [
        { key: 0, value: "January" },
        { key: 1, value: "February" },
        { key: 2, value: "March" },
        { key: 3, value: "April" },
        { key: 4, value: "May" },
        { key: 5, value: "June" },
        { key: 6, value: "July" },
        { key: 7, value: "August" },
        { key: 8, value: "September" },
        { key: 9, value: "October" },
        { key: 10, value: "November" },
        { key: 11, value: "December" }
    ];
    const years = Array.from({ length: 51 }, (v, i) => ({
        key: 2000 + i,
        value: 2000 + i
    }));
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
        setJournalId(articlesEditData?.journal_uuid);
        setAbstractData(articlesEditData.abstract);
        setValue("related_journal_highlights", articlesEditData.related_journal_highlights);
    }, []);
    useEffect(() => {
        if (journalId != "undefined" && journalId != "") {
            const volumeIssueList = async () => {
                try {
                    const accessToken = localStorage.getItem('accessToken');
                    const response = await fetch(`${API_BASE_URL}/admin/articleVolumeAndissueDropdownList/${journalId}`, {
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
                    setVolumeIssueData(data?.data);
                }
                catch (error) {
                    toastFailed(error.message);
                }
            };
            volumeIssueList();
            const articleTypeList = async () => {
                try {
                    const accessToken = localStorage.getItem('accessToken');
                    const response = await fetch(`${API_BASE_URL}/admin/articleTypeDropdpwn/${journalId}`, {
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
                    setArticleTypeData(data?.data);
                }
                catch (error) {
                    toastFailed(error.message);
                }
            };
            articleTypeList();
            const journalHighlightList = async () => {
                try {
                    const accessToken = localStorage.getItem('accessToken');
                    const response = await fetch(`${API_BASE_URL}/admin/journalHighlight/dropdownList/${journalId}`, {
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
                    setJournalHighlightData(data?.data);
                }
                catch (error) {
                    toastFailed(error.message);
                }
            };
            journalHighlightList();
        }
    }, [journalId]);
    const schema = yup
        .object({
        journal_uuid: yup.string().required('Journal  is required'),
        volume_issue_uuid: yup.string().required('Volume issue is required'),
        article_type_uuid: yup.string().required('Article type is required'),
        article_access_types: yup.string().required('Article access type is required'),
        month: yup.string().required('Month is required'),
        year: yup.string().required('Year is required'),
        journal_short_name: yup.string().required("Journal Short name is required"),
        article_title: yup.string().required("Article title is required"),
        slug: yup.string().required('Slug is required'),
        keyword: yup.string().required("Keyword is required"),
        related_journal_highlights: yup.array().required("Journal Highlights is required"),
        author_name: yup.string().required("Author name is required."),
        abstract: yup.string().required("Abstract is required"),
        start_page_number: yup.string().required("Start Page number is required"),
        end_page_number: yup.string().required("End Page number is required."),
        received_date: yup.string().required("Received Date is required."),
        manuscript_number: yup.string().required("Manuscript Number is required"),
        editor_assigned: yup.string().required("Editor Assigned is required"),
        pre_qc_number: yup.string().required("Pre QC number is required."),
        reviewed_date: yup.string().required("Reviewed Date is required."),
        qc_number: yup.string().required("QC number is required"),
        revised_date: yup.string().required("Revised Date is required"),
        revised_manuscript_number: yup.string().required("Revised Manuscript number is required."),
        accepted_date: yup.string().notRequired(),
        published_date: yup.string().required("Published Date is required"),
        article_citation: yup.string().required("Article citation is required"),
        article_copyright: yup.string().required("Article copyright is required."),
        sources_of_funding: yup.string().notRequired(),
        competing_interests: yup.string().required("competing interests is required."),
        supplimentory_file: yup.string().notRequired(),
        article_old_id: yup.string().notRequired(),
        old_pdf_name: yup.string().notRequired(),
        image: yup.string().notRequired(),
        is_active: yup.string().required("Is Active is required")
    })
        .required();
    const { register, handleSubmit, trigger, setValue, watch, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            journal_uuid: articlesEditData.journal_uuid,
            volume_issue_uuid: articlesEditData.volume_issue_uuid,
            article_type_uuid: articlesEditData.article_type_uuid,
            article_access_types: articlesEditData.article_access_types,
            month: articlesEditData.month,
            year: articlesEditData.year,
            journal_short_name: articlesEditData.journal_short_name,
            article_title: articlesEditData.article_title,
            keyword: articlesEditData.keyword,
            author_name: articlesEditData.author_name,
            abstract: articlesEditData.abstract,
            slug: articlesEditData.slug,
            start_page_number: articlesEditData.start_page_number,
            end_page_number: articlesEditData.end_page_number,
            received_date: articlesEditData.received_date
                ? new Date(articlesEditData.received_date).toISOString().split('T')[0]
                : "",
            manuscript_number: articlesEditData.manuscript_number,
            editor_assigned: articlesEditData.editor_assigned
                ? new Date(articlesEditData.editor_assigned).toISOString().split('T')[0]
                : "",
            pre_qc_number: articlesEditData.pre_qc_number,
            reviewed_date: articlesEditData.reviewed_date
                ? new Date(articlesEditData.reviewed_date).toISOString().split('T')[0]
                : "",
            qc_number: articlesEditData.qc_number,
            revised_date: articlesEditData.revised_date
                ? new Date(articlesEditData.revised_date).toISOString().split('T')[0]
                : "",
            revised_manuscript_number: articlesEditData.revised_manuscript_number,
            accepted_date: articlesEditData.accepted_date
                ? new Date(articlesEditData.accepted_date).toISOString().split('T')[0]
                : "",
            published_date: articlesEditData.published_date
                ? new Date(articlesEditData.published_date).toISOString().split('T')[0]
                : "",
            article_citation: articlesEditData.article_citation,
            article_copyright: articlesEditData.article_copyright,
            sources_of_funding: articlesEditData.sources_of_funding,
            competing_interests: articlesEditData.competing_interests,
            supplimentory_file: articlesEditData.supplimentory_file,
            article_old_id: articlesEditData.article_old_id,
            old_pdf_name: articlesEditData.old_pdf_name,
            image: articlesEditData.image,
            is_active: articlesEditData.is_active
        },
    });
    const selectedJournals = watch("related_journal_highlights");
    const handleCheckboxChange = (event) => {
        const { value, checked } = event.target;
        if (checked) {
            setValue("related_journal_highlights", [...selectedJournals, value]);
        }
        else {
            setValue("related_journal_highlights", selectedJournals.filter(uuid => uuid !== value));
        }
    };
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/ArticleUpdate/${articlesEditData.uuid}`, {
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
                navigate("/article-list");
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    async function getImageFileObject(imageFile) {
        console.log({ onAdd: imageFile });
        try {
            const accessToken = localStorage.getItem('accessToken');
            const formData = new FormData();
            formData.append('file', imageFile.file);
            const response = await fetch(`${API_BASE_URL}/upload/image`, {
                method: 'POST',
                body: formData,
                headers: {
                    'authorization': `Bearer ${accessToken}`
                }
            });
            if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(JSON.parse(errorMessage).message);
            }
            const data = await response.json();
            setValue('image', data?.data?.image?.filename);
            toastSuccess(data?.message);
        }
        catch (error) {
            toastFailed(error.message);
        }
    }
    function runAfterImageDelete(file) {
        console.log({ onDele: file });
        setValue('image', '');
    }
    const handlePhoneChange = (value) => {
        setPhone(value);
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Articles Edit/Update" }), _jsx(Link, { to: "/article-list", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Journal ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("journal_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.journal_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", value: articlesEditData.journal_uuid, onChange: (event) => {
                                                                setValue("journal_uuid", event.target.value);
                                                                setJournalId(event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Journal " }), journalData.map((item) => (_jsx("option", { value: item.uuid, children: item.journal_name }, item.uuid)))] }), errors.journal_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.journal_uuid.message === "string" &&
                                                                errors.journal_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Select Volume & Issue ", _jsx("span", { className: "text-danger", children: "*" }), "\u00A0\u00A0", _jsx(Link, { to: "/articles-volume-and-issue-add", children: _jsx("span", { style: { color: "#0d65ff", fontSize: 10, cursor: "pointer" }, children: " + ADD New Voume & issue (OR) Special issues Title >>" }) })] }), _jsxs(FormSelect, { ...register("volume_issue_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.volume_issue_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("volume_issue_uuid", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Volume & Issue" }), volumeIssueData.map((item) => (_jsxs("option", { value: item.uuid, selected: (item.uuid === articlesEditData.volume_issue_uuid), children: ["volume ", item.volume, " & Issue ", item.issue] }, item.uuid)))] }), errors.volume_issue_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.volume_issue_uuid.message === "string" &&
                                                                errors.volume_issue_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Article Type ", _jsx("span", { className: "text-danger", children: "*" }), "\u00A0\u00A0", _jsx(Link, { to: "/article-types-add", children: _jsx("span", { style: { color: "#0d65ff", fontSize: 10, cursor: "pointer" }, children: " + Article Type >>" }) })] }), _jsxs(FormSelect, { ...register("article_type_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.article_type_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("article_type_uuid", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Article Type" }), articleTypeData.map((item) => (_jsx("option", { value: item.uuid, selected: (item.uuid === articlesEditData.article_type_uuid), children: item.name }, item.uuid)))] }), errors.article_type_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.article_type_uuid.message === "string" &&
                                                                errors.article_type_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Article Access Type ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("article_access_types"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.article_access_types,
                                                            }), "aria-label": ".form-select-lg example", value: articlesEditData.article_access_types, id: "validation-form-1", onChange: (event) => {
                                                                setValue("article_access_types", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Article Access Type" }), _jsx("option", { value: "open access", children: "Open Access" }, "open access"), _jsx("option", { value: "subscription", children: "Subscription" }, "subscription")] }), errors.article_access_types && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.article_access_types.message === "string" &&
                                                                errors.article_access_types.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Month ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("month"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.month,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", value: articlesEditData.month, onChange: (event) => {
                                                                setValue("month", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Month" }), months.map((item) => (_jsx("option", { value: item.key, children: item.value }, item.key)))] }), errors.month && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.month.message === "string" &&
                                                                errors.month.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Years ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("year"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.year,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", value: articlesEditData.year, onChange: (event) => {
                                                                setValue("year", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Years" }), years.map((item) => (_jsx("option", { value: item.key, children: item.value }, item.key)))] }), errors.year && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.year.message === "string" &&
                                                                errors.year.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Enter Journal Short Name", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("journal_short_name"), id: "first_name", type: "text", name: "journal_short_name", className: clsx({
                                                                "border-danger": errors.journal_short_name,
                                                            }), placeholder: "Enter Journal Short Name" }), errors.journal_short_name && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.journal_short_name.message === "string" &&
                                                                errors.journal_short_name.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Article Title ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormTextarea, { ...register("article_title"), id: "first_name", name: "article_title", onChange: slugGenerate, className: clsx({
                                                                "border-danger": errors.article_title,
                                                            }), placeholder: "Enter Article Title" }), errors.article_title && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.article_title.message === "string" &&
                                                                errors.article_title.message }))] }) }), _jsx("div", { className: "col-span-12", children: _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Slug", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("slug"), id: "validation-form-2", type: "text", name: "slug", className: clsx({
                                                                    "border-danger": errors.slug,
                                                                }), placeholder: "Enter Slug" }), errors.slug && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.slug.message === "string" &&
                                                                    errors.slug.message }))] }) }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Enter Keywords", _jsx("span", { className: "text-danger", children: "*" }), "\u00A0\u00A0", _jsx("span", { children: "(Note : keyword should be separated with commas)" })] }), _jsx(FormTextarea, { ...register("keyword"), id: "first_name", name: "keyword", className: clsx({
                                                                "border-danger": errors.keyword,
                                                            }), placeholder: "Enter Keywords" }), errors.keyword && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.keyword.message === "string" &&
                                                                errors.keyword.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Related Journal Highlight", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx("div", { children: journalHightLightData.map((journal) => (_jsxs("div", { className: "flex items-center", children: [_jsx("input", { type: "checkbox", id: `journal-${journal.uuid}`, ...register("related_journal_highlights"), value: journal.uuid, onChange: handleCheckboxChange, className: "mr-2 mt-2" }), _jsx("label", { htmlFor: `journal-${journal.uuid}`, children: journal.highlight_name })] }, journal.uuid))) }), errors.related_journal_highlights && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.related_journal_highlights.message === "string" &&
                                                                errors.related_journal_highlights.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Author Names", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormTextarea, { ...register("author_name"), id: "first_name", name: "author_name", className: clsx({
                                                                "border-danger": errors.author_name,
                                                            }), placeholder: "Enter Keywords" }), errors.author_name && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.author_name.message === "string" &&
                                                                errors.author_name.message }))] }) }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Absctract Data", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: abstractData, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setAbstractData(data);
                                                                    setValue("abstract", data);
                                                                } }), errors.abstract && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.abstract.message === "string" &&
                                                                    errors.abstract.message }))] })] }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Start Page Number ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("start_page_number"), id: "first_name", type: "number", name: "start_page_number", className: clsx({
                                                                "border-danger": errors.start_page_number,
                                                            }) }), errors.start_page_number && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.start_page_number.message === "string" &&
                                                                errors.start_page_number.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["End Page Number ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("end_page_number"), id: "first_name", type: "number", name: "end_page_number", className: clsx({
                                                                "border-danger": errors.end_page_number,
                                                            }) }), errors.end_page_number && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.end_page_number.message === "string" &&
                                                                errors.end_page_number.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Received Date ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("received_date"), id: "first_name", type: "date", name: "received_date", className: clsx({
                                                                "border-danger": errors.received_date,
                                                            }) }), errors.received_date && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.received_date.message === "string" &&
                                                                errors.received_date.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Manuscript Number ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("manuscript_number"), id: "first_name", type: "text", name: "manuscript_number", className: clsx({
                                                                "border-danger": errors.manuscript_number,
                                                            }) }), errors.manuscript_number && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.manuscript_number.message === "string" &&
                                                                errors.manuscript_number.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Editor Assigned ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("editor_assigned"), id: "first_name", type: "date", name: "editor_assigned", className: clsx({
                                                                "border-danger": errors.editor_assigned,
                                                            }) }), errors.editor_assigned && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.editor_assigned.message === "string" &&
                                                                errors.editor_assigned.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["PreQC No ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("pre_qc_number"), id: "first_name", type: "text", name: "pre_qc_number", className: clsx({
                                                                "border-danger": errors.pre_qc_number,
                                                            }) }), errors.pre_qc_number && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.pre_qc_number.message === "string" &&
                                                                errors.pre_qc_number.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Reviewed Date ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("reviewed_date"), id: "first_name", type: "date", name: "reviewed_date", className: clsx({
                                                                "border-danger": errors.reviewed_date,
                                                            }) }), errors.reviewed_date && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.reviewed_date.message === "string" &&
                                                                errors.reviewed_date.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["QC No ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("qc_number"), id: "first_name", type: "text", name: "qc_number", className: clsx({
                                                                "border-danger": errors.qc_number,
                                                            }) }), errors.qc_number && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.qc_number.message === "string" &&
                                                                errors.qc_number.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Revised Date ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("revised_date"), id: "first_name", type: "date", name: "revised_date", className: clsx({
                                                                "border-danger": errors.revised_date,
                                                            }) }), errors.revised_date && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.revised_date.message === "string" &&
                                                                errors.revised_date.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Revised Manuscript No ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("revised_manuscript_number"), id: "first_name", type: "text", name: "revised_manuscript_number", className: clsx({
                                                                "border-danger": errors.revised_manuscript_number,
                                                            }) }), errors.revised_manuscript_number && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.revised_manuscript_number.message === "string" &&
                                                                errors.revised_manuscript_number.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsx(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: "Accepted Date" }), _jsx(FormInput, { ...register("accepted_date"), id: "first_name", type: "date", name: "accepted_date", className: clsx({
                                                                "border-danger": errors.accepted_date,
                                                            }) }), errors.accepted_date && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.accepted_date.message === "string" &&
                                                                errors.accepted_date.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Published Date ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("published_date"), id: "first_name", type: "date", name: "published_date", className: clsx({
                                                                "border-danger": errors.published_date,
                                                            }) }), errors.published_date && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.published_date.message === "string" &&
                                                                errors.published_date.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Enter Article Citation", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormTextarea, { ...register("article_citation"), id: "first_name", name: "article_citation", className: clsx({
                                                                "border-danger": errors.article_citation,
                                                            }) }), errors.article_citation && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.article_citation.message === "string" &&
                                                                errors.article_citation.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Enter Article Copyright", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormTextarea, { ...register("article_copyright"), id: "first_name", name: "article_copyright", className: clsx({
                                                                "border-danger": errors.article_copyright,
                                                            }) }), errors.article_copyright && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.article_copyright.message === "string" &&
                                                                errors.article_copyright.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form", children: [_jsx(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: "Enter Sources of Funding" }), _jsx(FormTextarea, { ...register("sources_of_funding"), id: "first_name", name: "sources_of_funding", className: clsx({
                                                                "border-danger": errors.sources_of_funding,
                                                            }) }), errors.sources_of_funding && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.sources_of_funding.message === "string" &&
                                                                errors.sources_of_funding.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Competing Interests ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("competing_interests"), className: "w-full mt-3 !box sm:mt-0", value: articlesEditData.competing_interests, 
                                                            // defaultValue={journalClassificationEditData.is_active ? "true" : "false"} 
                                                            onChange: (event) => { setValue("competing_interests", event.target.value); }, children: [_jsx("option", { children: "select" }), _jsx("option", { value: "yes", children: "yes" }), _jsx("option", { value: "no", children: "No" })] }), errors.competing_interests && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.competing_interests.message === "string" &&
                                                                errors.competing_interests.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsx(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: "Supplimentory file" }), _jsx(FormInput, { ...register("supplimentory_file"), id: "first_name", type: "text", name: "supplimentory_file", className: clsx({
                                                                "border-danger": errors.supplimentory_file,
                                                            }), placeholder: "Enter Supplimentory file" }), errors.supplimentory_file && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.supplimentory_file.message === "string" &&
                                                                errors.supplimentory_file.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsx(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: "Article Old Id" }), _jsx(FormInput, { ...register("article_old_id"), id: "first_name", type: "text", name: "article_old_id", className: clsx({
                                                                "border-danger": errors.article_old_id,
                                                            }), placeholder: "Enter Article Old Id" }), errors.article_old_id && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.article_old_id.message === "string" &&
                                                                errors.article_old_id.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsx(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: "Old PDF Name" }), _jsx(FormInput, { ...register("old_pdf_name"), id: "first_name", type: "text", name: "old_pdf_name", className: clsx({
                                                                "border-danger": errors.old_pdf_name,
                                                            }), placeholder: "Enter Article Old Id" }), errors.old_pdf_name && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.old_pdf_name.message === "string" &&
                                                                errors.old_pdf_name.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsx(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: "Browse Image" }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObject(img), onFileRemoved: (img) => runAfterImageDelete(img) }), errors.image && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.image.message === "string" &&
                                                                errors.image.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: ["previous Uplloaded Image", _jsx("img", { src: articlesEditData.image_url, crossOrigin: "anonymous" })] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_active"), className: "w-full mt-3 !box sm:mt-0", defaultValue: articlesEditData.is_active ? "true" : "false", onChange: (event) => { setValue("is_active", event.target.value); }, children: [_jsx("option", { children: "Change Status" }), _jsx("option", { value: "true", children: "Active" }), _jsx("option", { value: "false", children: "Inactive" })] }), errors.is_active && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_active.message === "string" &&
                                                                errors.is_active.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
