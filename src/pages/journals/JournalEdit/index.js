import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, FormSelect, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import ImageUploader from "react-image-upload";
import "react-image-upload/dist/index.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import API_BASE_URL from "@/stores/constant";
import { useState, useEffect } from 'react';
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const journalEditData = location.state;
    const [journalClassificationData, setJournalClassificationData] = useState([]);
    const [previousImage, setPreviousImage] = useState(undefined);
    const [phone, setPhone] = useState("");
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
        setValue('journal_slug', slug);
    };
    useEffect(() => {
        setPhone(journalEditData.whatsapp_number);
        setPreviousImage(journalEditData.image_url);
    }, []);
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
    const schema = yup
        .object({
        journal_classification_uuid: yup.string().required('Journal Classification is required'),
        journal_name: yup.string().required('Journal name is required'),
        issn: yup.string().required('ISSN is required'),
        // whatsapp_number: yup.string().required('Wahtsapp number is required').matches(/^[0-9]{10}$/, 'Wahtsapp number must be exactly 10 digits'),
        whatsapp_number: yup.string().required('WhatsApp number is required'),
        logo: yup.string().required(),
        journal_slug: yup.string().required("Journal slug is required."),
        is_open_access: yup.string().required('IS open Access is required'),
        is_active: yup.string().required('Status is required')
    })
        .required();
    const { register, handleSubmit, trigger, formState: { errors }, setValue } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            journal_classification_uuid: journalEditData.journal_classification_uuid,
            journal_name: journalEditData.journal_name,
            journal_slug: journalEditData.journal_slug,
            issn: journalEditData.issn,
            whatsapp_number: journalEditData.whatsapp_number,
            logo: journalEditData.logo,
            is_open_access: journalEditData.is_open_access,
            is_active: journalEditData.is_active,
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journalUpdate/${journalEditData.uuid}`, {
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
                navigate("/journals");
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
            setValue('logo', data?.data?.image?.filename);
            toastSuccess(data?.message);
        }
        catch (error) {
            toastFailed(error.message);
        }
    }
    function runAfterImageDelete(file) {
        console.log({ onDele: file });
        setValue('logo', '');
    }
    const handlePhoneChange = (value) => {
        setPhone(value);
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Journal Update" }), _jsx(Link, { to: "/journals", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Journal Classification", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("journal_classification_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.journal_classification_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", defaultValue: journalEditData.journal_classification_uuid, onChange: (event) => {
                                                                setValue("journal_classification_uuid", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Journal Classification" }), journalClassificationData.map((item) => (_jsx("option", { value: item.uuid, selected: item.uuid === journalEditData.journal_classification_uuid, children: item.name }, item.uuid)))] }), errors.journal_classification_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.journal_classification_uuid.message === "string" &&
                                                                errors.journal_classification_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Journal Name", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("journal_name"), id: "first_name", type: "text", name: "journal_name", className: clsx({
                                                                "border-danger": errors.journal_name,
                                                            }), placeholder: "Enter First Name" }), errors.journal_name && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.journal_name.message === "string" &&
                                                                errors.journal_name.message }))] }) }), _jsx("div", { className: "col-span-12 ", children: _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Slug", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("journal_slug"), id: "validation-form-2", type: "text", name: "journal_slug", className: clsx({
                                                                    "border-danger": errors.journal_slug,
                                                                }), placeholder: "Enter Slug" }), errors.journal_slug && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.journal_slug.message === "string" &&
                                                                    errors.journal_slug.message }))] }) }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: [_jsxs("h1", { children: ["Upload Journal Logo here", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObject(img), onFileRemoved: (img) => runAfterImageDelete(img) }), errors.logo && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.logo.message === "string" &&
                                                                errors.logo.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: ["Previous Uploaded Image", _jsx("img", { src: previousImage, alt: "Previous Image", height: 100, width: 100, crossOrigin: "anonymous" })] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "last_name", className: "flex flex-col w-full sm:flex-row", children: ["ISSN ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("issn"), id: "last_name", type: "text", name: "issn", className: clsx({
                                                                "border-danger": errors.issn,
                                                            }), placeholder: "Enter ISSN Number" }), errors.issn && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.issn.message === "string" &&
                                                                errors.issn.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "mobile", className: "flex flex-col w-full sm:flex-row", children: ["Wahtsapp Number", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(PhoneInput, { ...register("whatsapp_number"), international: true, defaultCountry: "US", value: phone, className: clsx("w-full p-2 border rounded-lg focus:outline-none focus:ring-2", {
                                                                "border-red-500": errors.whatsapp_number,
                                                                "border-gray-300": !errors.whatsapp_number
                                                            }), onChange: handlePhoneChange }), errors.whatsapp_number && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.whatsapp_number.message === "string" &&
                                                                errors.whatsapp_number.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Is Open For Access", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_open_access"), className: "w-full mt-3 !box sm:mt-0", defaultValue: journalEditData.is_open_access ? "true" : "false", onChange: (event) => { setValue("is_open_access", event.target.value); }, children: [_jsx("option", { children: "select" }), _jsx("option", { value: "true", children: "yes" }), _jsx("option", { value: "false", children: "No" })] }), errors.is_open_access && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_open_access.message === "string" &&
                                                                errors.is_open_access.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_active"), className: "w-full mt-3 !box sm:mt-0", defaultValue: journalEditData.is_active ? "true" : "false", onChange: (event) => { setValue("is_active", event.target.value); }, children: [_jsx("option", { children: "Change Status" }), _jsx("option", { value: "true", children: "Active" }), _jsx("option", { value: "false", children: "Inactive" })] }), errors.is_active && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_active.message === "string" &&
                                                                errors.is_active.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
