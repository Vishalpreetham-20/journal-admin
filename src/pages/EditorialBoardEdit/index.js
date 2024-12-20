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
    const location = useLocation();
    const [aboutData, setAboutData] = useState('');
    const [biographyData, setBiographyData] = useState('');
    const [researchInterestData, setResearchInterestData] = useState('');
    const editorialBoardEditData = location.state;
    const [previousImage, setPreviousImage] = useState(undefined);
    useEffect(() => {
        setPreviousImage(editorialBoardEditData.image_url);
        setAboutData(editorialBoardEditData.about);
        setBiographyData(editorialBoardEditData.biography);
        setResearchInterestData(editorialBoardEditData.research_interest);
    }, []);
    const schema = yup
        .object({
        board_type: yup.string().required('Board Type is required'),
        name: yup.string().required("Name is required.").min(2),
        image: yup.string().required('Image is required'),
        about: yup.string().required("About is required."),
        biography: yup.string().required("Biography is required."),
        research_interest: yup.string().required("Research Interest is required."),
        is_active: yup.string().required('Status is required')
    })
        .required();
    const { register, trigger, handleSubmit, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            board_type: editorialBoardEditData.board_type,
            name: editorialBoardEditData.name,
            about: editorialBoardEditData.about,
            biography: editorialBoardEditData.biography,
            research_interest: editorialBoardEditData.research_interest,
            image: editorialBoardEditData.image,
            is_active: editorialBoardEditData.is_active,
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/editorialBoardUpdate/${editorialBoardEditData.uuid}`, {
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
                navigate("/EditorialBoard");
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
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Editorial Board Update" }), _jsx(Link, { to: "/EditorialBoard", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs("h1", { className: "mb-2", children: ["Editorial Board Type", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { className: "w-full !box sm:mt-0", defaultValue: editorialBoardEditData.board_type, onChange: (event) => { setValue("board_type", event.target.value); }, children: [_jsx("option", { children: "Select Type" }), _jsx("option", { value: "editorial", children: "Editor" }), _jsx("option", { value: "reviewer", children: "Reviewer" })] })] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Name", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("name"), id: "validation-form-2", type: "text", name: "name", className: clsx({
                                                                "border-danger": errors.name,
                                                            }), placeholder: "Enter Name" }), errors.name && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.name.message === "string" &&
                                                                errors.name.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: [_jsxs("h1", { children: ["Upload image here", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObject(img), onFileRemoved: (img) => runAfterImageDelete(img) }), errors.image && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.image.message === "string" &&
                                                                errors.image.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: ["Previous Uploaded Image", _jsx("img", { src: previousImage, alt: "Previous Image", height: 100, width: 100, crossOrigin: "anonymous" })] }) }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["About", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: aboutData, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setAboutData(data);
                                                                    setValue("about", data);
                                                                } }), errors.about && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.about.message === "string" &&
                                                                    errors.about.message }))] })] }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Boiography", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: biographyData, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setBiographyData(data);
                                                                    setValue("biography", data);
                                                                } }), errors.biography && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.biography.message === "string" &&
                                                                    errors.biography.message }))] })] }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Research Interest", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: researchInterestData, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setResearchInterestData(data);
                                                                    setValue("research_interest", data);
                                                                } }), errors.research_interest && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.research_interest.message === "string" &&
                                                                    errors.research_interest.message }))] })] }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_active"), className: "w-full mt-3 !box sm:mt-0", defaultValue: editorialBoardEditData.is_active ? "true" : "false", onChange: (event) => { setValue("is_active", event.target.value); }, children: [_jsx("option", { children: "Change Status" }), _jsx("option", { value: "true", children: "Active" }), _jsx("option", { value: "false", children: "Inactive" })] }), errors.is_active && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_active.message === "string" &&
                                                                errors.is_active.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
