import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, FormSelect, } from "@/components/Base/Form";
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
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
function Main() {
    const navigate = useNavigate();
    const [editorData, setEditorData] = useState('');
    const location = useLocation();
    const journalClassificationEditData = location.state;
    const [previousImage, setPreviousImage] = useState(undefined);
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
    useEffect(() => {
        setPreviousImage(journalClassificationEditData.image_url);
        setEditorData(journalClassificationEditData.description);
    }, []);
    const schema = yup
        .object({
        name: yup.string().required('Journal name is required.').min(2, 'Journal name must be at leat 2 characters.'),
        image: yup.string().notRequired().default(""),
        is_active: yup.string().required('Status is required'),
        slug: yup.string().required('Slug is required'),
        description: yup.string().notRequired()
    })
        .required();
    const { register, trigger, handleSubmit, formState: { errors }, setValue } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            name: journalClassificationEditData.name,
            slug: journalClassificationEditData.slug,
            image: journalClassificationEditData.image,
            description: journalClassificationEditData.description,
            is_active: journalClassificationEditData.is_active,
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journalClassificationUpdate/${journalClassificationEditData.uuid}`, {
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
                navigate("/journalclassification");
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
        setValue('image', journalClassificationEditData.image);
    }
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Journal Classification Update" }), _jsx(Link, { to: "/journalclassification", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Journal classification name", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("name"), id: "validation-form-2", type: "text", name: "name", onChange: slugGenerate, className: clsx({
                                                                "border-danger": errors.name,
                                                            }), placeholder: "Enter classification name" }), errors.name && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.name.message === "string" &&
                                                                errors.name.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_active"), className: "w-full mt-3 !box sm:mt-0", defaultValue: journalClassificationEditData.is_active ? "true" : "false", onChange: (event) => { setValue("is_active", event.target.value); }, children: [_jsx("option", { children: "Change Status" }), _jsx("option", { value: "true", children: "Active" }), _jsx("option", { value: "false", children: "Inactive" })] }), errors.is_active && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_active.message === "string" &&
                                                                errors.is_active.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: [_jsxs("h1", { children: ["Upload image here", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObject(img), onFileRemoved: (img) => runAfterImageDelete(img) }), errors.image && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.image.message === "string" &&
                                                                errors.image.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: ["Previous Uploaded Image", _jsx("img", { src: previousImage, alt: "Previous Image", height: 100, width: 100, crossOrigin: "anonymous" })] }) })] }), _jsx("div", { className: "col-span-12 mt-5", children: _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Slug", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("slug"), id: "validation-form-2", type: "text", name: "slug", className: clsx({
                                                            "border-danger": errors.slug,
                                                        }), placeholder: "Enter Slug" }), errors.slug && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.slug.message === "string" &&
                                                            errors.slug.message }))] }) }) }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Description", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: editorData, onChange: (event, editor) => {
                                                            const data = editor.getData();
                                                            setEditorData(data);
                                                            setValue("description", data);
                                                        } }), errors.description && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.description.message === "string" &&
                                                            errors.description.message }))] })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
