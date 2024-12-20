import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormSelect, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import "@/styles/custom.css";
import { useState } from "react";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const dataId = location.state;
    const [articleUUID, setArticleUUID] = useState(dataId?.article_uuid);
    const [journalUUIDS, setJournalUUIDS] = useState(dataId?.journal_uuid);
    const schema = yup
        .object({
        is_converted_into_new_format: yup.boolean().required('status is required'),
    })
        .required();
    const { register, handleSubmit, trigger, setValue, watch, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/Article/updateIsNewFormatConvert/${articleUUID}`, {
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
                navigate("/article-list");
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "New Format Convert Updated" }), _jsx(Link, { to: "/article-list", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-3", children: _jsxs("div", { className: "input-form lg:col-span-4", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Is Converted into new format ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_converted_into_new_format"), className: "w-full mt-3 !box sm:mt-0", 
                                                    // defaultValue={journalClassificationEditData.is_active ? "true" : "false"} 
                                                    onChange: (event) => { setValue("is_converted_into_new_format", JSON.parse(event.target.value)); }, children: [_jsx("option", { children: "select" }), _jsx("option", { value: "true", children: "yes" }), _jsx("option", { value: "false", children: "No" })] }), errors.is_converted_into_new_format && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_converted_into_new_format.message === "string" &&
                                                        errors.is_converted_into_new_format.message }))] }) }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
