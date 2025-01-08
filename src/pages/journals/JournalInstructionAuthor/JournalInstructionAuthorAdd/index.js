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
import { useState, useEffect, useRef } from "react";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";
import "@/styles/custom.css";
import { Base64 } from "@/utils/base64";
// Custom Upload Adapter Plugin
function MyCustomUploadAdapterPlugin(editor) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
        return new MyUploadAdapter(loader);
    };
}
// Implementation of Upload Adapter
class MyUploadAdapter {
    loader;
    constructor(loader) {
        this.loader = loader;
    }
    upload() {
        return this.loader.file
            .then((file) => {
            return new Promise((resolve, reject) => {
                const formData = new FormData();
                formData.append('upload', file);
                fetch(`${API_BASE_URL}/upload/editorimage`, {
                    method: 'POST',
                    body: formData,
                })
                    .then((response) => response.json())
                    .then((data) => {
                    console.log(data.url);
                    resolve({
                        default: data.url, // Ensure your API responds with the uploaded file URL
                    });
                })
                    .catch((error) => {
                    reject(error);
                });
            });
        });
    }
    abort() {
        // Handle the abort logic if necessary
    }
}
function Main() {
    let typeList = [
        {
            value: 'instructions-to-authors',
            label: 'Instruction for Authors'
        },
        {
            value: 'ethical-malpractices',
            label: "Publication ethics & malpractice statement"
        }
    ];
    const navigate = useNavigate();
    const location = useLocation();
    // const journalData: JournalDataInterface = location.state;
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('journalUUID');
    const [journalData, setJournalData] = useState(JSON.parse(Base64.decode(encodedData)));
    const [journalInstruction, setAboutJournalInstruction] = useState([]);
    const [content, setContent] = useState('');
    const containerRef = useRef(null);
    useEffect(() => {
        if (containerRef.current) {
            const images = containerRef.current.querySelectorAll("img");
            images.forEach((img) => {
                img.setAttribute("crossorigin", "anonymous");
            });
        }
    }, [content]);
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
        defaultValues: {
            type: (journalInstruction.length > 0) ? journalInstruction[0].type : ""
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/JournalAuthorInstructionUpdate`, {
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
                const response = await fetch(`${API_BASE_URL}/admin/JournalAuthorInstructionEdit/${journalData?.uuid}`, {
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
                setAboutJournalInstruction(data?.data);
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
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", children: [_jsx("b", { style: { color: "green" }, children: journalData?.journal_name }), "  ADD/EDIT Instructions for Authors"] }), _jsx(Link, { to: "/journals", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", ref: containerRef, children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Select Type", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("type"), formSelectSize: "sm", className: clsx({
                                                        "sm": "mt-2 mr-2",
                                                        "border-danger": errors.type,
                                                    }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                        setValue("type", event.target.value);
                                                        if (journalInstruction.length > 0) {
                                                            let found = false;
                                                            for (let i = 0; i < journalInstruction.length; i++) {
                                                                if (journalInstruction[i].type === event.target.value) {
                                                                    found = true;
                                                                    setValue("content", journalInstruction[i].content);
                                                                    setContent(journalInstruction[i].content);
                                                                }
                                                            }
                                                            if (found === false) {
                                                                setValue("content", "");
                                                                setContent("");
                                                            }
                                                        }
                                                    }, children: [_jsx("option", { value: "", children: "Select Type" }), typeList.map((item) => (_jsx("option", { value: item.value, selected: journalInstruction.length > 0 && journalInstruction[0].type === item.value, children: item.label }, item.value)))] }), errors.type && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.type.message === "string" &&
                                                        errors.type.message }))] }) }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Instructions for Authors", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: content, config: {
                                                            extraPlugins: [MyCustomUploadAdapterPlugin],
                                                        }, onChange: (event, editor) => {
                                                            let data = editor.getData();
                                                            setContent(data);
                                                            setValue("content", data, { shouldValidate: true });
                                                        } }), errors.content && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.content.message === "string" &&
                                                            errors.content.message }))] })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
