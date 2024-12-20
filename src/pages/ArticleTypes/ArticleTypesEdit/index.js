import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, FormSelect, } from "@/components/Base/Form";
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
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [journalData, setJournalData] = useState([]);
    const articleTypeEditData = location.state;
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
        name: yup.string().required('Article type  is required'),
        is_active: yup.string().required('Status is required')
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            journal_uuid: articleTypeEditData.journal_uuid,
            name: articleTypeEditData.name,
            is_active: articleTypeEditData.is_active,
        },
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/articleTypeUpdate/${articleTypeEditData.uuid}`, {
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
                navigate("/article-types-list");
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Article Type Add" }), _jsx(Link, { to: "/article-types-list", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Journal ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("journal_uuid"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.journal_uuid,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", name: "journal_uuid", value: articleTypeEditData.journal_uuid, onChange: (event) => {
                                                                setValue("journal_uuid", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Journal Classification" }), journalData.map((item) => (_jsx("option", { value: item.uuid, children: item.journal_name }, item.uuid)))] }), errors.journal_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.journal_uuid.message === "string" &&
                                                                errors.journal_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Enter Journal Short Name", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("name"), id: "first_name", type: "text", name: "name", className: clsx({
                                                                "border-danger": errors.name,
                                                            }), placeholder: "Enter Journal Short Name" }), errors.name && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.name.message === "string" &&
                                                                errors.name.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "is_active", className: "flex flex-col w-full sm:flex-row", children: ["Status", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_active"), className: "w-full mt-3 !box sm:mt-0", defaultValue: articleTypeEditData.is_active ? "true" : "false", onChange: (event) => { setValue("is_active", event.target.value); }, children: [_jsx("option", { children: "Change Status" }), _jsx("option", { value: "true", children: "Active" }), _jsx("option", { value: "false", children: "Inactive" })] }), errors.is_active && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_active.message === "string" &&
                                                                errors.is_active.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
