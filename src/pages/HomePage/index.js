import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import ImageUploader from "react-image-upload";
import "react-image-upload/dist/index.css";
function Main() {
    const [pageContent, setPageContent] = useState('');
    const [homePageEditData, setHomePageEditData] = useState([{ banner_image: null, about_text: "", image_url: "" }]);
    const [previousImage, setPreviousImage] = useState(undefined);
    const [update, setUpdate] = useState(9);
    useEffect(() => {
        const PageData = (async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/homepageData`, {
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
                //   console.log(`DATA : ${data.data}`)
                setHomePageEditData(data.data);
                if (data.data.length > 0) {
                    setPageContent(data?.data[0]?.about_text);
                    // setValue('banner_image',data.data[0]?.banner_image);
                    setPreviousImage(data?.data[0]?.image_url);
                }
            }
            catch (error) {
                toastFailed(error.message);
            }
        });
        PageData();
    }, [update]);
    const schema = yup
        .object({
        banner_image: yup.string().notRequired(),
        about_text: yup.string().required("About is required.")
    })
        .required();
    const { register, trigger, handleSubmit, formState: { errors }, setValue } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            banner_image: homePageEditData[0]?.banner_image,
            about_text: homePageEditData[0]?.about_text
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (payload.banner_image === null) {
            payload.banner_image = "";
        }
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/updateHomePage`, {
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
                setUpdate(Math.random());
                toastSuccess(data?.message);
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
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Update Home Page" }), _jsx(Link, { to: "/all-page", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: [_jsx("h1", { children: "Update Banner Image here" }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObject(img), onFileRemoved: (img) => runAfterImageDelete(img) }), errors.banner_image && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.banner_image.message === "string" &&
                                                                errors.banner_image.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: ["Previous Uploaded Banner Image", _jsx("img", { src: previousImage, alt: "Previous Image", height: 100, width: 100, crossOrigin: "anonymous" })] }) })] }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["About Text", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: pageContent, onChange: (event, editor) => {
                                                            const data = editor.getData();
                                                            setPageContent(data);
                                                            setValue("about_text", data);
                                                        } }), errors.about_text && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.about_text.message === "string" &&
                                                            errors.about_text.message }))] })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
