import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, FormSelect } from "@/components/Base/Form";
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
import ImageUploader from "react-image-upload";
import "react-image-upload/dist/index.css";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [journalData, setJournalData] = useState([]);
    const advertisementBannerEditData = location.state;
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
    const schema = yup
        .object({
        journal_uuid: yup.string().required('Journal  is required'),
        special_issue_advertisement_title: yup.string().required('Special Issue/Advertisement title  is required'),
        banner_type: yup.string().required("Banner type is required."),
        conference_link: yup.string().required("Conference Link is required."),
        banner_image: yup.string().required("Banner Image is required."),
        end_date: yup.string().required("End date is required."),
        is_active: yup.string().required('Status  is required')
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            journal_uuid: advertisementBannerEditData.journal_uuid,
            special_issue_advertisement_title: advertisementBannerEditData.special_issue_advertisement_title,
            banner_type: advertisementBannerEditData.banner_type,
            conference_link: advertisementBannerEditData.conference_link,
            end_date: advertisementBannerEditData.end_date
                ? new Date(advertisementBannerEditData.end_date).toISOString().split('T')[0]
                : "",
            banner_image: advertisementBannerEditData.banner_image,
            is_active: advertisementBannerEditData.is_active,
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/AdvertisementBannerUpdate/${advertisementBannerEditData.uuid}`, {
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
                navigate("/special-issue-and-advertisement-banners");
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
            setValue('banner_image', data?.data?.image?.filename);
            toastSuccess(data?.message);
        }
        catch (error) {
            toastFailed(error.message);
        }
    }
    function runAfterImageDelete(file) {
        console.log({ onDele: file });
        setValue('banner_image', '');
    }
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Special Issues & Advertisement Banner Edit" }), _jsx(Link, { to: "/special-issue-and-advertisement-banners", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Journal ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("journal_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.journal_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("journal_uuid", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Journal Classification" }), journalData.map((item) => (_jsx("option", { value: item.uuid, selected: (item.uuid === advertisementBannerEditData.journal_uuid), children: item.journal_name }, item.uuid)))] }), errors.journal_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.journal_uuid.message === "string" &&
                                                                errors.journal_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Special Issue/Advertisement title ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("special_issue_advertisement_title"), id: "validation-form-2", type: "text", name: "special_issue_advertisement_title", className: clsx({
                                                                "border-danger": errors.special_issue_advertisement_title,
                                                            }), placeholder: "Enter Journal Highlight Name" }), errors.special_issue_advertisement_title && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.special_issue_advertisement_title.message === "string" &&
                                                                errors.special_issue_advertisement_title.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Banner type ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("banner_type"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.banner_type,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("banner_type", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Banner Type" }), _jsx("option", { value: "journal", selected: ('journal' === advertisementBannerEditData.banner_type), children: "Journal" }, "journal"), _jsx("option", { value: "covid19", selected: ('covid19' === advertisementBannerEditData.banner_type), children: "Covid-19" }, "covid19"), _jsx("option", { value: "conference", selected: ('conference' === advertisementBannerEditData.banner_type), children: "Conference" }, "conference"), _jsx("option", { value: "advertisement", selected: ('advertisement' === advertisementBannerEditData.banner_type), children: "Advertisement" }, "advertisement")] }), errors.banner_type && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.banner_type.message === "string" &&
                                                                errors.banner_type.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Conference Link ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("conference_link"), id: "validation-form-2", type: "text", name: "conference_link", className: clsx({
                                                                "border-danger": errors.conference_link,
                                                            }), placeholder: "Enter Conference Link" }), errors.conference_link && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.conference_link.message === "string" &&
                                                                errors.conference_link.message }))] }) }), _jsxs("div", { className: "col-span-12 intro-y lg:col-span-3", children: [_jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs("h1", { children: ["Upload Banner Image", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObject(img), onFileRemoved: (img) => runAfterImageDelete(img) }), errors.banner_image && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.banner_image.message === "string" &&
                                                                    errors.banner_image.message }))] }), _jsx("span", { style: { color: 'green' }, children: "Note : Image must be less than 25kb and size(740X90)" })] }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsx("p", { children: "Previous uploaded image" }), _jsx("img", { src: advertisementBannerEditData?.banner_image_url, crossOrigin: "anonymous" })] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_active"), className: "w-full mt-3 !box sm:mt-0", defaultValue: advertisementBannerEditData.is_active ? "true" : "false", onChange: (event) => { setValue("is_active", event.target.value); }, children: [_jsx("option", { children: "Change Status" }), _jsx("option", { value: "true", children: "Active" }), _jsx("option", { value: "false", children: "Inactive" })] }), errors.is_active && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_active.message === "string" &&
                                                                errors.is_active.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Conference / Special issue end Date ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("end_date"), id: "validation-form-2", type: "date", name: "end_date", className: clsx({
                                                                "border-danger": errors.end_date,
                                                            }) }), errors.end_date && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.end_date.message === "string" &&
                                                                errors.end_date.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
