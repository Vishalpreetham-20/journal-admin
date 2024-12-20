import { jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { Preview, } from "@/components/Base/PreviewComponent";
import { FormInput } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate, useLocation } from 'react-router-dom';
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import clsx from "clsx";
import { useState, useEffect } from "react";
import { Base64 } from "@/utils/base64";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('article');
    const [articleData, setArticleData] = useState({ _id: "", journal_uuid: "", article_title: "", doi: "", uuid: "" });
    useEffect(() => {
        if (encodedData) {
            try {
                // Decode and parse only if encodedData is not null
                const decodedData = Base64.decode(encodedData);
                const data = JSON.parse(decodedData);
                console.log("DATA : ", data);
                setArticleData(data);
            }
            catch (error) {
                console.error("Failed to parse article data:", error);
            }
        }
    }, [encodedData]);
    const schema = yup
        .object({
        doi: yup.string().required('DOI is required')
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            doi: articleData?.doi
        }
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/Article/updateArticledoi/${articleData?.uuid}`, {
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
    return (_jsx(_Fragment, { children: _jsx("div", { className: "flex items-center justify-center ", children: _jsxs("div", { style: { width: "90%" }, className: " px-5 pt-5 mt-5 intro-y box bg-slate-800 text-white", children: [_jsx("div", { className: "flex flex-col pb-5 -mx-5  lg:flex-row ", children: _jsxs("div", { className: "px-5 ", children: ["Add Update DOI for \" ", articleData?.article_title, " \""] }) }), _jsx("div", { className: "mt-5 flex items-center justify-center", children: _jsx("div", { children: "* (Eg : DOI prefix/ISSN last two digits of years, volume number, PDF no)" }) }), _jsx("div", { className: "flex item-center justify-center", children: _jsx("div", { className: "item-center justify-center", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsx("div", { className: "grid grid-cols-12 gap-12 mt-5", children: _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form", children: [_jsx(FormInput, { ...register("doi"), id: "doi", type: "text", name: "doi", className: clsx("text-black", {
                                                                "border-danger": errors.doi,
                                                            }), placeholder: "" }), errors.doi && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.doi.message === "string" &&
                                                                errors.doi.message }))] }) }) }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mb-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) }) })] }) }) }));
}
export default Main;
