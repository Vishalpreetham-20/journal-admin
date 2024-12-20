import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormSelect } from "@/components/Base/Form";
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
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import "@/styles/custom.css";
import { Base64 } from "@/utils/base64";
function Main() {
    let typeList = [
        {
            value: 'guidelines',
            label: 'Guidelines'
        },
        {
            value: 'upcoming-special-issues',
            label: "Upcoming Special Issues"
        }
    ];
    const navigate = useNavigate();
    const location = useLocation();
    // const journalData: JournalDataInterface = location.state;
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('journalUUID');
    const [journalData, setJournalData] = useState(JSON.parse(Base64.decode(encodedData)));
    const [journalSpecialIssues, setAboutJournalSpecialIssues] = useState([]);
    const [content, setContent] = useState('');
    const schema = yup
        .object({
        journal_uuid: yup.string().required('Journal uuid is required'),
        type: yup.string().required('Type is required'),
        content: yup.string().required('Content is required'),
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/JournalSpecialIssuesUpdate`, {
                    method: 'POST',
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
                navigate("/journals");
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    useEffect(() => {
        const journalAuthorInstructionDataGet = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/JournalSpecialIssuesEdit/${journalData?.uuid}`, {
                    method: 'GET',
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
                setAboutJournalSpecialIssues(data?.data);
                setValue("journal_uuid", journalData.uuid);
                if (Object.keys(data?.data).length > 0) {
                    setValue("type", data?.data[0].type);
                    setValue("content", data?.data[0].content);
                    setContent(data?.data[0].content);
                }
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        journalAuthorInstructionDataGet();
    }, []);
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", children: [_jsx("b", { style: { color: "green" }, children: journalData?.journal_name }), "  ADD/EDIT Special Issues"] }), _jsx(Link, { to: "/journals", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Select Type", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("type"), formSelectSize: "sm", className: clsx({
                                                        "sm": "mt-2 mr-2",
                                                        "border-danger": errors.type,
                                                    }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                        setValue("type", event.target.value);
                                                        if (journalSpecialIssues.length > 0) {
                                                            let found = false;
                                                            for (let i = 0; i < journalSpecialIssues.length; i++) {
                                                                if (journalSpecialIssues[i].type === event.target.value) {
                                                                    found = true;
                                                                    setValue("content", journalSpecialIssues[i].content);
                                                                    setContent(journalSpecialIssues[i].content);
                                                                }
                                                            }
                                                            if (found === false) {
                                                                setValue("content", "");
                                                                setContent("");
                                                            }
                                                        }
                                                    }, children: [_jsx("option", { value: "", children: "Select Type" }), typeList.map((item) => (_jsx("option", { value: item.value, selected: journalSpecialIssues.length > 0 && journalSpecialIssues[0].type === item.value, children: item.label }, item.value)))] }), errors.type && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.type.message === "string" &&
                                                        errors.type.message }))] }) }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Instructions for Authors", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: content, onChange: (event, editor) => {
                                                            const data = editor.getData();
                                                            setContent(data);
                                                            setValue("content", data);
                                                        } }), errors.content && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.content.message === "string" &&
                                                            errors.content.message }))] })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
