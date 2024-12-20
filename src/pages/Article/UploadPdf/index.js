import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [journalId, setJournalId] = useState(location.state.uuid);
    const [journalUUID, setJournalUUID] = useState(location.state.journal_uuid);
    const [uploadFileName, setUploadFileName] = useState("No File Choosen");
    console.log("journalId : ", journalId);
    const schema = yup
        .object({
        pdf: yup.string().required()
    })
        .required();
    const { register, trigger, handleSubmit, formState: { errors }, setValue } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/Article/updatePdf/${journalId}`, {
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
    async function handleFileChange(event) {
        try {
            const accessToken = localStorage.getItem('accessToken');
            if (!accessToken) {
                throw new Error('No access token found.');
            }
            const file = event.target.files[0];
            if (!file) {
                throw new Error('No file selected.');
            }
            const formData = new FormData();
            formData.append('file', file);
            const response = await fetch(`${API_BASE_URL}/upload/image`, {
                method: 'POST',
                body: formData,
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    // Note: FormData automatically sets the correct Content-Type header
                }
            });
            if (!response.ok) {
                const errorMessage = await response.text();
                const parsedError = JSON.parse(errorMessage);
                throw new Error(parsedError.message || 'Upload failed');
            }
            const data = await response.json();
            setValue('pdf', data?.data?.image?.filename);
            setUploadFileName(data?.data?.image?.filename);
            toastSuccess(data?.message || 'Upload successful');
        }
        catch (error) {
            toastFailed(error.message || 'An unexpected error occurred');
        }
    }
    // const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    //   const file = event.target.files?.[0];
    //   if (file) {
    //     getImageFileObject(file);
    //   }
    // };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Article Upload Pdf" }), _jsx("a", { href: `/article-preview?journalUUID=${encodeURIComponent(btoa(journalUUID))}`, rel: "noopener noreferrer", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsx("div", { className: "grid grid-cols-12 gap-6 mt-5", children: _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", children: [">>Upload Pdf For:", _jsx("span", { className: "text-danger", children: "*" }), _jsx("br", {}), _jsx("span", { style: { color: "#6495ED" }, children: "Awareness and Knowledge of patients about dental implants as choice to Replace Missing Teeth in king Abdullah Medical City Makkah, Saudi Arbia" })] }), _jsx(FormInput, { ...register("pdf"), id: "validation-form-2", type: "file", name: "name", onChange: handleFileChange, className: clsx({
                                                            "border-danger": errors.pdf,
                                                        }) }), _jsxs("p", { children: [" Uploaded File : ", uploadFileName] }), errors.pdf && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.pdf.message === "string" &&
                                                            errors.pdf.message }))] }) }) }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
