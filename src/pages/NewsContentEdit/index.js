import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, FormSelect, FormTextarea, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import ImageUploader from "react-image-upload";
import "react-image-upload/dist/index.css";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const newsContentEditData = location.state;
    const [contentType, setContentType] = useState("");
    const [reporterData, setReporterData] = useState([]);
    const [languageData, setLanguageData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [subcategoryData, setSubCategoryData] = useState([]);
    const [language_uuid, setLanguageUuid] = useState("");
    const [category_uuid, setCategoryUuid] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    useEffect(() => {
        const getLanguageList = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/dropdown/languageList`, {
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
                setLanguageData(data?.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        const getReporterList = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/reporter/dropdownList`, {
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
                setReporterData(data?.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        getReporterList();
        getLanguageList();
        setLanguageUuid(newsContentEditData.language_uuid);
        setCategoryUuid(newsContentEditData.category_uuid);
        setImageUrl(newsContentEditData.image);
        setContentType(newsContentEditData.content_type);
    }, []);
    useEffect(() => {
        const categoryList = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/dropdown/categoryList/${language_uuid}`, {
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
                setCategoryData(data?.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        if (language_uuid !== "") {
            categoryList();
        }
    }, [language_uuid]);
    useEffect(() => {
        const subCategoryList = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/dropdown/subcategoryList/${category_uuid}`, {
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
                setSubCategoryData(data?.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        if (category_uuid !== "") {
            subCategoryList();
        }
    }, [category_uuid]);
    const schema = yup
        .object({
        language_uuid: yup.string().required("Language is required"),
        category_uuid: yup.string().required('Category is required'),
        sub_category_uuid: yup.string().default(""),
        reporter_uuid: yup.string().required("Reporter is required"),
        content_type: yup.string().required("Content Type is required."),
        image: yup.string().test('is-image-required', 'Image is required', function (value, context) {
            const contentType = context.parent.content_type;
            return contentType === 'image' ? !!value : true;
        }),
        video_thumbnail_link: yup.string().test('is-video-thumbnail-required', 'Video thumbnail link is required', function (value, context) {
            const contentType = context.parent.content_type;
            return contentType === 'video' ? !!value : true;
        }),
        video_link: yup.string().test('is-video-link-required', 'Video link is required', function (value, context) {
            const contentType = context.parent.content_type;
            return contentType === 'video' ? !!value : true;
        }),
        title: yup.string().required("Title is required.").max(100, "Title length should not be more than 100 characters."),
        news_content: yup.string().required("News Content is required.").max(600, "News Content should not be more than 600 characters."),
        is_active: yup.string().required('Status is required')
    })
        .required();
    const { register, trigger, handleSubmit, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            image: newsContentEditData.image,
            video_thumbnail_link: newsContentEditData.video_thumbnail_link,
            video_link: newsContentEditData.video_link,
            language_uuid: newsContentEditData.language_uuid,
            title: newsContentEditData.title,
            category_uuid: newsContentEditData.category_uuid,
            sub_category_uuid: newsContentEditData.sub_category_uuid,
            reporter_uuid: newsContentEditData.reporter_uuid,
            content_type: newsContentEditData.content_type,
            news_content: newsContentEditData.news_content,
            is_active: newsContentEditData.is_active
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                if (imageUrl === payload.image) {
                    delete payload.image;
                }
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/newsContentUpdate/${newsContentEditData.uuid}`, {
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
                navigate("/news-content");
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
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "News Content Update" }), _jsx(Link, { to: "/news-content", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Language", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("language_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.language_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("language_uuid", event.target.value);
                                                                setLanguageUuid(event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Language" }), languageData.map((item) => (_jsx("option", { value: item.uuid, selected: newsContentEditData.language_uuid === item.uuid, children: item.title }, item.uuid)))] }), errors.language_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.language_uuid.message === "string" &&
                                                                errors.language_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Category", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("category_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.category_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("category_uuid", event.target.value);
                                                                setCategoryUuid(event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Category" }), categoryData.map((item) => (_jsx("option", { value: item.uuid, selected: newsContentEditData.category_uuid === item.uuid, children: item.category_name }, item.uuid)))] }), errors.category_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.category_uuid.message === "string" &&
                                                                errors.category_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsx(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: "Sub Category" }), _jsxs(FormSelect, { ...register("sub_category_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.sub_category_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("sub_category_uuid", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Sub Category" }), subcategoryData.map((item) => (_jsx("option", { value: item.uuid, selected: newsContentEditData.sub_category_uuid === item.uuid, children: item.sub_category_name }, item.uuid)))] }), errors.sub_category_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.sub_category_uuid.message === "string" &&
                                                                errors.sub_category_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Reporter", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("reporter_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.reporter_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("reporter_uuid", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Reporter" }), reporterData.map((item) => (_jsx("option", { value: item.uuid, selected: newsContentEditData.reporter_uuid === item.uuid, children: item.name }, item.uuid)))] }), errors.reporter_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.reporter_uuid.message === "string" &&
                                                                errors.reporter_uuid.message }))] }) })] }), _jsx("div", { className: "grid grid-cols-12 gap-6 mt-5", children: _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Content Type", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("content_type"), formSelectSize: "sm", className: clsx({
                                                            "sm": "mt-2 mr-2",
                                                            "border-danger": errors.content_type,
                                                        }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                            setContentType(event.target.value);
                                                            setValue("content_type", event.target.value);
                                                        }, defaultValue: newsContentEditData.content_type, children: [_jsx("option", { value: "", children: "Select Content Type" }), _jsx("option", { value: "image", children: "Image " }), _jsx("option", { value: "video", children: "Video " })] }), errors.content_type && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.content_type.message === "string" &&
                                                            errors.content_type.message }))] }) }) }), contentType === 'image' && _jsx(_Fragment, { children: _jsxs("div", { className: "flex ", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-3 mt-5", children: _jsxs("div", { className: "input-form lg:col-span-3", children: [_jsxs("h1", { children: ["Upload image here", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObject(img), onFileRemoved: (img) => runAfterImageDelete(img) }), errors.image && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.image.message === "string" &&
                                                                    errors.image.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3 ml-5 mt-5", children: _jsxs("div", { className: "input-form lg:col-span-3 ml-5", children: ["Previous Uploaded Image", _jsx("img", { className: "mt-3", src: imageUrl, alt: "Previous Image", height: 100, width: 100, crossOrigin: "anonymous" })] }) })] }) }), contentType === 'video' && _jsxs(_Fragment, { children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6 mt-5", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Video Thumbnail Link", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("video_thumbnail_link"), id: "validation-form-2", type: "text", name: "video_thumbnail_link", className: clsx({
                                                                "border-danger": errors.video_thumbnail_link,
                                                            }), placeholder: "Enter Video thumbnail Link" }), errors.video_thumbnail_link && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.video_thumbnail_link.message === "string" &&
                                                                errors.video_thumbnail_link.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6 mt-5", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Video Link", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("video_link"), id: "validation-form-2", type: "text", name: "video_link", className: clsx({
                                                                "border-danger": errors.video_link,
                                                            }), placeholder: "Enter viideo Link" }), errors.video_link && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.video_link.message === "string" &&
                                                                errors.video_link.message }))] }) })] }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6 mt-5", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Title", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("title"), id: "validation-form-2", type: "text", name: "title", className: clsx({
                                                        "border-danger": errors.title,
                                                    }), placeholder: "Enter title of news" }), errors.title && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.title.message === "string" &&
                                                        errors.title.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6 mt-5", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["News Content", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormTextarea, { ...register("news_content"), id: "validation-form-2", rows: 10, name: "news_content", className: clsx({
                                                        "border-danger": errors.news_content,
                                                    }), placeholder: "Write news content here......." }), errors.news_content && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.news_content.message === "string" &&
                                                        errors.news_content.message }))] }) }), _jsx("div", { className: "grid grid-cols-12 gap-6 mt-5", children: _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_active"), className: "w-full mt-3 !box sm:mt-0", defaultValue: newsContentEditData.is_active ? "true" : "false", onChange: (event) => { setValue("is_active", event.target.value); }, children: [_jsx("option", { children: "Change Status" }), _jsx("option", { value: "true", children: "Active" }), _jsx("option", { value: "false", children: "Inactive" })] }), errors.is_active && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_active.message === "string" &&
                                                            errors.is_active.message }))] }) }) }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
