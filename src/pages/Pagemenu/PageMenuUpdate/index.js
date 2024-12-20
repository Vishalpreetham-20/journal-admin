import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, FormSelect, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "react-image-upload/dist/index.css";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";
import { useEffect, useState } from "react";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const pageMenuEditData = location.state;
    const [parentMenu, setParentMenu] = useState(false);
    const [parentMenuData, setParentMenuData] = useState([]);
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
        setParentMenu(pageMenuEditData.is_paraent);
        const getParentMenuList = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/pagemenu/parentmenu`, {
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
                setParentMenuData(data?.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        getParentMenuList();
    }, []);
    const schema = yup
        .object({
        parent_menu_uuid: yup.string().notRequired(),
        menu: yup.string().required("Menu is required.").min(2),
        slug: yup.string().required('Slug is required'),
        is_paraent: yup.boolean().notRequired().default(false),
        sort_order: yup.number().required("Sort Order is required"),
        is_active: yup.string().required("Status is required.")
    })
        .required();
    const { register, trigger, handleSubmit, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            parent_menu_uuid: pageMenuEditData.parent_menu_uuid,
            menu: pageMenuEditData.menu,
            slug: pageMenuEditData.slug,
            is_paraent: pageMenuEditData.is_paraent,
            sort_order: pageMenuEditData.sort_order,
            is_active: pageMenuEditData.is_active
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/pagemenu/update/${pageMenuEditData.uuid}`, {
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
                navigate("/page-menu");
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Page Menu Add" }), _jsx(Link, { to: "/page-menu", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsx("h1", { className: "mb-2", children: "Parent Menu" }), _jsxs(FormSelect, { className: "w-full !box sm:mt-0", onChange: (event) => { setValue("parent_menu_uuid", event.target.value); }, children: [_jsx("option", { children: "Select Parent Menu" }), parentMenuData.map((item) => (_jsx("option", { value: item.uuid, selected: pageMenuEditData.parent_menu_uuid === item.uuid, children: item.menu }, item.uuid)))] })] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Menu Name", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("menu"), id: "validation-form-2", type: "text", name: "menu", onChange: slugGenerate, className: clsx({
                                                                "border-danger": errors.menu,
                                                            }), placeholder: "Enter Name" }), errors.menu && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.menu.message === "string" &&
                                                                errors.menu.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Slug", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("slug"), id: "validation-form-2", type: "text", name: "slug", className: clsx({
                                                                "border-danger": errors.slug,
                                                            }), placeholder: "Enter Name" }), errors.slug && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.slug.message === "string" &&
                                                                errors.slug.message }))] }) }), _jsxs("div", { className: "col-span-12 intro-y lg:col-span-6 mt-5", children: [_jsx("input", { id: `is_parent`, type: "checkbox", checked: parentMenu === true, onChange: (e) => {
                                                            setValue('is_paraent', e.target.checked);
                                                            setParentMenu(e.target.checked);
                                                        }, value: "", className: "w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" }, "is_parent"), _jsx("label", { htmlFor: "checked-checkbox", className: "ms-2 text-sm ", children: _jsx("small", { style: { color: "#d68910" }, children: " IS Parent Menu" }) })] })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_active"), className: "w-full mt-3 !box sm:mt-0", defaultValue: pageMenuEditData.is_active ? "true" : "false", onChange: (event) => { setValue("is_active", event.target.value); }, children: [_jsx("option", { children: " Status" }), _jsx("option", { value: "true", children: "Active" }), _jsx("option", { value: "false", children: "Inactive" })] }), errors.is_active && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_active.message === "string" &&
                                                                errors.is_active.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "validation-form-2", className: "flex flex-col w-full sm:flex-row", children: ["Sort Order", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("sort_order"), id: "validation-form-2", type: "number", name: "sort_order", className: clsx({
                                                                "border-danger": errors.sort_order,
                                                            }), placeholder: "Enter Sort number" }), errors.sort_order && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.sort_order.message === "string" &&
                                                                errors.sort_order.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
