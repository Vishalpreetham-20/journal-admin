import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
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
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import Switch from 'react-switch';
function Main() {
    let FormeditDefaultData = [{
            color_logo: "",
            white_logo: "",
            email: "",
            phone: "",
            reprint_advertisement: "",
            address: "",
            registered_address: "",
            copyright_text: "",
            map_iframe: "",
            social_media_link: [{ name: "", icon: "", link: "", is_active: false }]
        }];
    const [address, setAddress] = useState('');
    const [registered_address, setregisteredAddress] = useState('');
    const [mapiframe, setMapiframe] = useState('');
    const [siteSettingEditData, setSiteSettingEditData] = useState(FormeditDefaultData);
    const [previousUploadedColorLogo, setPreviousUploadedColorLogo] = useState(undefined);
    const [previousUploadedWhiteLogo, setPreviousUploadedWhiteLogo] = useState(undefined);
    const [update, setUpdate] = useState(9);
    const [phone, setPhone] = useState("");
    const [isActiveFacebook, setIsActiveFacebook] = useState(false);
    const [isActiveLinkedin, setIsActiveLinkedin] = useState(false);
    const [isActiveTwitter, setIsActiveTwitter] = useState(false);
    const [isActiveInstagram, setIsActiveInstagram] = useState(false);
    useEffect(() => {
        const PageData = (async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/websitesettingData`, {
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
                setSiteSettingEditData(data.data);
                if (data.data.length > 0) {
                    setAddress(data?.data[0]?.address);
                    setregisteredAddress(data.data[0]?.registered_address);
                    setMapiframe(data?.data[0]?.map_iframe);
                    setValue('color_logo', data.data[0]?.color_logo);
                    setValue('white_logo', data.data[0]?.white_logo);
                    setPreviousUploadedColorLogo(data?.data[0]?.color_logo_url);
                    setPreviousUploadedWhiteLogo(data?.data[0].white_logo_url);
                    setValue('phone', data.data[0]?.phone);
                    setPhone(data.data[0]?.phone);
                    setValue('email', data.data[0]?.email);
                    setValue('reprint_advertisement', data.data[0]?.reprint_advertisement);
                    setValue('copyright_text', data.data[0]?.copyright_text);
                    // setValue('reprint_advertisement', data.data?.reprint_advertisement)
                    data.data[0]?.social_media_link.forEach((item) => {
                        if (item?.name === 'facebook') {
                            setValue('facebook_icon', item.icon || '');
                            setValue('facebook_link', item.link || '');
                            setValue("facebook_is_active", item.is_active || false);
                            setIsActiveFacebook(item.is_active || false);
                        }
                        if (item?.name === 'linkedin') {
                            setValue('linkedin_icon', item.icon || '');
                            setValue('linkedin_link', item.link || '');
                            setValue("linkedin_is_active", item.is_active || false);
                            setIsActiveLinkedin(item.is_active || false);
                        }
                        if (item?.name === 'twitter') {
                            setValue('twitter_icon', item.icon || '');
                            setValue('twitter_link', item.link || '');
                            setValue("twitter_is_active", item.is_active || false);
                            setIsActiveTwitter(item.is_active || false);
                        }
                        if (item?.name === 'instagram') {
                            setValue('instagram_icon', item.icon || '');
                            setValue('instagram_link', item.link || '');
                            setValue("instagram_is_active", item.is_active || false);
                            setIsActiveInstagram(item.is_active || false);
                        }
                    });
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
        color_logo: yup.string().required("Color Logo is required"),
        white_logo: yup.string().required("White Logo is required."),
        email: yup.string().email("Invalid email format").required("Email is required"),
        phone: yup.string().required("Phone is required"),
        reprint_advertisement: yup.string().notRequired(),
        address: yup.string().required("Address is required"),
        registered_address: yup.string().required("Registered address is required."),
        copyright_text: yup.string().required("Copyright text is required"),
        map_iframe: yup.string().required("Map iframe is required"),
        facebook_icon: yup.string().required("Facebook icon is requred."),
        facebook_link: yup.string().required('Facebook Link is required'),
        facebook_is_active: yup.boolean().required('Facebook is active required'),
        linkedin_icon: yup.string().required('Linkedin icon is required.'),
        linkedin_link: yup.string().required('Linkedin Link is required'),
        linkedin_is_active: yup.boolean().required('Linkedin is active required'),
        twitter_icon: yup.string().required('Twitter icon is required'),
        twitter_link: yup.string().required('Twtter Link is required.'),
        twitter_is_active: yup.boolean().required('Twitter is active required'),
        instagram_icon: yup.string().required('Instagram icon is required.'),
        instagram_link: yup.string().required('Instagram  Link is required.'),
        instagram_is_active: yup.boolean().required('Instagram is active required'),
    })
        .required();
    const { register, trigger, handleSubmit, formState: { errors }, setValue } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            color_logo: siteSettingEditData[0]?.color_logo || '',
            white_logo: siteSettingEditData[0]?.white_logo || '',
            phone: siteSettingEditData[0]?.phone || '',
            email: siteSettingEditData[0]?.email || ''
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            let social_media_link = [
                {
                    name: 'facebook',
                    icon: payload.facebook_icon,
                    link: payload.facebook_link,
                    is_active: payload.facebook_is_active
                },
                {
                    name: 'instagram',
                    icon: payload.instagram_icon,
                    link: payload.instagram_link,
                    is_active: payload.instagram_is_active
                },
                {
                    name: 'twitter',
                    icon: payload.twitter_icon,
                    link: payload.twitter_link,
                    is_active: payload.twitter_is_active
                },
                {
                    name: 'linkedin',
                    icon: payload.linkedin_icon,
                    link: payload.linkedin_link,
                    is_active: payload.linkedin_is_active
                }
            ];
            let payloadData = {
                social_media_link: social_media_link,
                color_logo: payload.color_logo,
                white_logo: payload.white_logo,
                email: payload.email,
                phone: payload.phone,
                reprint_advertisement: payload.reprint_advertisement,
                address: payload.address,
                registered_address: payload.registered_address,
                copyright_text: payload.copyright_text,
                map_iframe: payload.map_iframe
            };
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/websitesettingUpdate`, {
                    method: 'POST',
                    body: JSON.stringify(payloadData),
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
    async function getImageFileObjectColorLogo(imageFile) {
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
            setValue('color_logo', data?.data?.image?.filename);
            toastSuccess(data?.message);
        }
        catch (error) {
            toastFailed(error.message);
        }
    }
    function runAfterImageDeleteColorLogo(file) {
        console.log({ onDele: file });
        setValue('color_logo', '');
    }
    async function getImageFileObjectWhiteLogo(imageFile) {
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
            setValue('white_logo', data?.data?.image?.filename);
            toastSuccess(data?.message);
        }
        catch (error) {
            toastFailed(error.message);
        }
    }
    function runAfterImageDeleteWhiteLogo(file) {
        console.log({ onDele: file });
        setValue('white_logo', '');
    }
    const handlePhoneChange = (value) => {
        setPhone(value);
        setValue('phone', value);
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Update Home Page" }), _jsx(Link, { to: "/all-page", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: [_jsxs("h1", { children: ["Update Color LOGO here", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObjectColorLogo(img), onFileRemoved: (img) => runAfterImageDeleteColorLogo(img) }), errors.color_logo && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.color_logo.message === "string" &&
                                                                errors.color_logo.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: ["Previous Uploaded Color LOGO", _jsx("img", { src: previousUploadedColorLogo, alt: "Previous Image", height: 100, width: 100, crossOrigin: "anonymous" })] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: [_jsxs("h1", { children: ["Update White LOGO here", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(ImageUploader, { onFileAdded: (img) => getImageFileObjectWhiteLogo(img), onFileRemoved: (img) => runAfterImageDeleteWhiteLogo(img) }), errors.white_logo && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.white_logo.message === "string" &&
                                                                errors.white_logo.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-3", children: ["Previous Uploaded White LOGO", _jsx("img", { src: previousUploadedWhiteLogo, alt: "Previous Image", height: 100, width: 100, crossOrigin: "anonymous" })] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "input-form lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Email", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("email"), id: "validation-form-2", type: "text", name: "email", className: clsx({
                                                                "border-danger": errors.email,
                                                            }), placeholder: "Enter email" }), errors.email && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.email.message === "string" &&
                                                                errors.email.message }))] }) }), _jsx("div", { className: "input-form lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Phone", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(PhoneInput, { ...register("phone"), international: true, defaultCountry: "US", value: phone, className: clsx("w-full p-2 border rounded-lg focus:outline-none focus:ring-2", {
                                                                "border-red-500": errors.phone,
                                                                "border-gray-300": !errors.phone
                                                            }), onChange: handlePhoneChange }), errors.phone && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.phone.message === "string" &&
                                                                errors.phone.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "input-form lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Reprint/ Advertisement", _jsx("span", { className: "text-danger" })] }), _jsx(FormInput, { ...register("reprint_advertisement"), id: "validation-form-2", type: "text", name: "reprint_advertisement", className: clsx({
                                                                "border-danger": errors.reprint_advertisement,
                                                            }), placeholder: "Enter Reprint/ Advertisement " }), errors.reprint_advertisement && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.reprint_advertisement.message === "string" &&
                                                                errors.reprint_advertisement.message }))] }) }), _jsx("div", { className: "input-form lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Copyright Text", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("copyright_text"), id: "validation-form-2", type: "text", name: "copyright_text", className: clsx({
                                                                "border-danger": errors.copyright_text,
                                                            }), placeholder: "Enter Phone Number" }), errors.copyright_text && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.copyright_text.message === "string" &&
                                                                errors.copyright_text.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Address", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: address, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setAddress(data);
                                                                    setValue("address", data);
                                                                } }), errors.address && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.address.message === "string" &&
                                                                    errors.address.message }))] })] }), _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Registered Address", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: registered_address, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setregisteredAddress(data);
                                                                    setValue("registered_address", data);
                                                                } }), errors.registered_address && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.registered_address.message === "string" &&
                                                                    errors.registered_address.message }))] })] })] }), _jsx("div", { className: "grid grid-cols-12 gap-6 mt-5", children: _jsxs("div", { className: "input-form lg:col-span-12", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Map Iframe", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: mapiframe, onChange: (event, editor) => {
                                                                const data = editor.getData();
                                                                setMapiframe(data);
                                                                setValue("map_iframe", data);
                                                            } }), errors.map_iframe && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.map_iframe.message === "string" &&
                                                                errors.map_iframe.message }))] })] }) }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "input-form lg:col-span-3", children: _jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Social Media Name", _jsx("span", { className: "text-danger", children: "*" })] }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Icon", _jsx("span", { className: "text-danger", children: "*" })] }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Link", _jsx("span", { className: "text-danger", children: "*" })] }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "input-form lg:col-span-3", children: _jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Facebook", _jsx("span", { className: "text-danger", children: "*" })] }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsx(FormInput, { ...register("facebook_icon"), id: "validation-form-2", type: "text", name: "facebook_icon", className: clsx({
                                                        "border-danger": errors.facebook_icon,
                                                    }), placeholder: "facebook icon " }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsx(FormInput, { ...register("facebook_link"), id: "validation-form-2", type: "text", name: "facebook_link", className: clsx({
                                                        "border-danger": errors.facebook_link,
                                                    }), placeholder: "facebook Link" }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsxs("div", { className: "flex items-center", children: [_jsx("span", { className: "mr-2", children: isActiveFacebook ? "Active" : "Inactive" }), _jsx(Switch, { checked: isActiveFacebook, onChange: (checked) => {
                                                                setIsActiveFacebook(checked);
                                                                setValue("facebook_is_active", checked);
                                                            }, onColor: "#0d65ff", offColor: "#cccccc", onHandleColor: "#ffffff", offHandleColor: "#ffffff", handleDiameter: 20, uncheckedIcon: false, checkedIcon: false, height: 20, width: 48, className: "react-switch" })] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "input-form lg:col-span-3", children: _jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Linkedin", _jsx("span", { className: "text-danger", children: "*" })] }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsx(FormInput, { ...register("linkedin_icon"), id: "validation-form-2", type: "text", name: "linkedin_icon", className: clsx({
                                                        "border-danger": errors.linkedin_icon,
                                                    }), placeholder: "Linkedin Icon" }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsx(FormInput, { ...register("linkedin_link"), id: "validation-form-2", type: "text", name: "linkedin_link", className: clsx({
                                                        "border-danger": errors.linkedin_link,
                                                    }), placeholder: "linkedin url" }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsxs("div", { className: "flex items-center", children: [_jsx("span", { className: "mr-2", children: isActiveLinkedin ? "Active" : "Inactive" }), _jsx(Switch, { checked: isActiveLinkedin, onChange: (checked) => {
                                                                setIsActiveLinkedin(checked);
                                                                setValue("linkedin_is_active", checked);
                                                            }, onColor: "#0d65ff", offColor: "#cccccc", onHandleColor: "#ffffff", offHandleColor: "#ffffff", handleDiameter: 20, uncheckedIcon: false, checkedIcon: false, height: 20, width: 48, className: "react-switch" })] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "input-form lg:col-span-3", children: _jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Twitter", _jsx("span", { className: "text-danger", children: "*" })] }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsx(FormInput, { ...register("twitter_icon"), id: "validation-form-2", type: "text", name: "twitter_icon", className: clsx({
                                                        "border-danger": errors.twitter_icon,
                                                    }), placeholder: "Twitter icon" }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsx(FormInput, { ...register("twitter_link"), id: "validation-form-2", type: "text", name: "twitter_link", className: clsx({
                                                        "border-danger": errors.twitter_link,
                                                    }), placeholder: "Twitter url" }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsxs("div", { className: "flex items-center", children: [_jsx("span", { className: "mr-2", children: isActiveTwitter ? "Active" : "Inactive" }), _jsx(Switch, { checked: isActiveTwitter, onChange: (checked) => {
                                                                setIsActiveTwitter(checked);
                                                                setValue("twitter_is_active", checked);
                                                            }, onColor: "#0d65ff", offColor: "#cccccc", onHandleColor: "#ffffff", offHandleColor: "#ffffff", handleDiameter: 20, uncheckedIcon: false, checkedIcon: false, height: 20, width: 48, className: "react-switch" })] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "input-form lg:col-span-3", children: _jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Instagram", _jsx("span", { className: "text-danger", children: "*" })] }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsx(FormInput, { ...register("instagram_icon"), id: "validation-form-2", type: "text", name: "instagram_icon", className: clsx({
                                                        "border-danger": errors.instagram_icon,
                                                    }), placeholder: "Instagram icon" }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsx(FormInput, { ...register("instagram_link"), id: "validation-form-2", type: "text", name: "instagram_link", className: clsx({
                                                        "border-danger": errors.instagram_link,
                                                    }), placeholder: "Instagram url" }) }), _jsx("div", { className: "input-form lg:col-span-3", children: _jsxs("div", { className: "flex items-center", children: [_jsx("span", { className: "mr-2", children: isActiveInstagram ? "Active" : "Inactive" }), _jsx(Switch, { checked: isActiveInstagram, onChange: (checked) => {
                                                                setIsActiveInstagram(checked);
                                                                setValue("instagram_is_active", checked);
                                                            }, onColor: "#0d65ff", offColor: "#cccccc", onHandleColor: "#ffffff", offHandleColor: "#ffffff", handleDiameter: 20, uncheckedIcon: false, checkedIcon: false, height: 20, width: 48, className: "react-switch" })] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
