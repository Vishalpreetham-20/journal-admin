import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormSelect, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import { useState, useEffect } from "react";
import "@/styles/custom.css";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [editorData, setEditorData] = useState('');
    const [articleHeadingData, setArticleHeadingData] = useState([]);
    const journal_uuid = location.state.journal_uuid;
    const article_uuid = location.state.article_uuid;
    const editData = location.state;
    useEffect(() => {
        setEditorData(editData.content);
        const journalList = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/FullTextHeadingDropdownList/${journal_uuid}`, {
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
                setArticleHeadingData(data?.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        journalList();
    }, []);
    const schema = yup
        .object({
        heading_uuid: yup.string().required('Heading  is required'),
        content: yup.string().required('Content  is required')
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            heading_uuid: editData.heading_uuid,
            content: editData.content
        }
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        payload.article_uuid = article_uuid;
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/FullTextUpdate/${editData.uuid}`, {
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
                navigate("/full-text", { state: { article_uuid: article_uuid, journal_uuid: journal_uuid } });
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Fulltext  Edit" }), _jsx(Link, { to: "/full-text", state: { article_uuid: article_uuid, journal_uuid: journal_uuid }, children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Heading ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("heading_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.heading_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("heading_uuid", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Heading" }), articleHeadingData.map((item) => (_jsx("option", { value: item.uuid, selected: (item.uuid === editData.heading_uuid), children: item.heading }, item.uuid)))] }), errors.heading_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.heading_uuid.message === "string" &&
                                                                errors.heading_uuid.message }))] }) }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Content", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: editorData, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setEditorData(data);
                                                                    setValue("content", data);
                                                                } }), errors.content && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.content.message === "string" &&
                                                                    errors.content.message }))] })] })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
