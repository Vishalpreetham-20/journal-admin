import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput } from "@/components/Base/Form";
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
    const navigate = useNavigate();
    const location = useLocation();
    // const journalData: JournalDataInterface = location.state;
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('journalUUID');
    const [journalData, setJournalData] = useState(JSON.parse(Base64.decode(encodedData)));
    const [address, setAddress] = useState('');
    const [mapiframe, setMapiframe] = useState('');
    const [registerAddress, setRegisterAddress] = useState('');
    const schema = yup
        .object({
        journal_uuid: yup.string().required('Journal uuid is required'),
        address: yup.string().required('Address is required'),
        email: yup.string().required('Email is required'),
        phone_number: yup.string().required('Phone Number is required'),
        registered_address: yup.string().required('Registered Address is required'),
        reprint_advertisement: yup.string().required('Reprint Advertisement is required'),
        map_iframe: yup.string().required("Map ifrmae is required.")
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
                const response = await fetch(`${API_BASE_URL}/admin/JournalContactEdit/${journalData?.uuid}`, {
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
                setValue("address", data?.data.address);
                setValue("email", data?.data.email);
                if (data?.data?.map_iframe) {
                    setMapiframe(data?.data?.map_iframe);
                }
                setValue("phone_number", data?.data.phone_number);
                setValue("registered_address", data?.data.registered_address);
                setValue("reprint_advertisement", data?.data.reprint_advertisement);
                if (Object.keys(data?.data).length > 0) {
                    setAddress(data?.data.address);
                    setRegisterAddress(data?.data.registered_address);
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
                const response = await fetch(`${API_BASE_URL}/admin/JournalContactUpdate`, {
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
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", children: [_jsx("b", { style: { color: "green" }, children: journalData?.journal_name }), "  ADD/EDIT Contact"] }), _jsx(Link, { to: "/journals", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsxs("div", { className: "col-span-6 intro-y lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["ADDRESS", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: address, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setAddress(data);
                                                                    setValue("address", data);
                                                                } }), errors.address && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.address.message === "string" &&
                                                                    errors.address.message }))] })] }), _jsxs("div", { className: "col-span-6 intro-y lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["REGISTERED ADDRESS", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: registerAddress, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setRegisterAddress(data);
                                                                    setValue("registered_address", data);
                                                                } }), errors.registered_address && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.registered_address.message === "string" &&
                                                                    errors.registered_address.message }))] })] })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-6 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "phone_number", className: "flex flex-col w-full sm:flex-row", children: ["Phone Number", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("phone_number"), id: "phone_number", type: "text", name: "phone_number", className: clsx({
                                                                "border-danger": errors.phone_number,
                                                            }), placeholder: "91XXXXXXXX" }), errors.phone_number && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.phone_number.message === "string" &&
                                                                errors.phone_number.message }))] }) }), _jsx("div", { className: "col-span-6 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "email", className: "flex flex-col w-full sm:flex-row", children: ["Email", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("email"), id: "email", type: "text", name: "email", className: clsx({
                                                                "border-danger": errors.email,
                                                            }), placeholder: "Enter Email" }), errors.email && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.email.message === "string" &&
                                                                errors.email.message }))] }) })] }), _jsx("div", { className: "grid grid-cols-12 gap-6 mt-5", children: _jsx("div", { className: "col-span-6 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "reprint_advertisement", className: "flex flex-col w-full sm:flex-row", children: ["REPRINTS / ADVERTISEMENT", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("reprint_advertisement"), id: "reprint_advertisement", type: "text", name: "reprint_advertisement", className: clsx({
                                                            "border-danger": errors.reprint_advertisement,
                                                        }), placeholder: "Enter Email" }), errors.reprint_advertisement && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.reprint_advertisement.message === "string" &&
                                                            errors.reprint_advertisement.message }))] }) }) }), _jsx("div", { className: "grid grid-cols-12 gap-6 mt-5", children: _jsxs("div", { className: "input-form lg:col-span-12", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Map Iframe", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: mapiframe, onChange: (event, editor) => {
                                                                const data = editor.getData();
                                                                setMapiframe(data);
                                                                setValue("map_iframe", data);
                                                            } }), errors.map_iframe && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.map_iframe.message === "string" &&
                                                                errors.map_iframe.message }))] })] }) }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
