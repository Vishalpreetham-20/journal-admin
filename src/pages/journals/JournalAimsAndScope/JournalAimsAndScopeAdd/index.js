import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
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
    const navigate = useNavigate();
    const location = useLocation();
    const [aimsAndScope, setAimsAndScope] = useState('');
    // const journalData: JournalDataInterface = location.state;
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('journalUUID');
    const [journalData, setJournalData] = useState(JSON.parse(Base64.decode(encodedData)));
    const schema = yup
        .object({
        journal_uuid: yup.string().required('Journal uuid is required'),
        aims_and_scope: yup.string().required('Address is required')
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });
    useEffect(() => {
        const journalContactDataGet = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/JournalAimsAndScopeEdit/${journalData?.uuid}`, {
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
                setValue("journal_uuid", journalData.uuid);
                if (data?.data?.aims_and_scope) {
                    setValue("aims_and_scope", data.data.aims_and_scope);
                    setAimsAndScope(data.data.aims_and_scope);
                }
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        journalContactDataGet();
    }, []);
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/JournalAimsAndScopeUpdate`, {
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
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", children: [_jsx("b", { style: { color: "green" }, children: journalData?.journal_name }), "  ADD/EDIT Aims and Scope"] }), _jsx(Link, { to: "/journals", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsx("div", { className: "grid grid-cols-12 gap-6 mt-5", children: _jsxs("div", { className: "input-form lg:col-span-12", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Aims and Scope", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: aimsAndScope, onChange: (event, editor) => {
                                                                const data = editor.getData();
                                                                setAimsAndScope(data);
                                                                setValue("aims_and_scope", data);
                                                            } }), errors.aims_and_scope && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.aims_and_scope.message === "string" &&
                                                                errors.aims_and_scope.message }))] })] }) }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
