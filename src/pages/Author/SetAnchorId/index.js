import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import { useState, useEffect } from "react";
import "@/styles/custom.css";
import { authorList } from "@/stores/author/action";
import { useDispatch } from 'react-redux';
function Main() {
    const navigate = useNavigate();
    const [journalData, setJournalData] = useState([]);
    const [authorLists, setAuthorList] = useState([]);
    const location = useLocation();
    const dataId = location.state;
    const [selectedOptions, setSelectedOptions] = useState(dataId.anchor_ids);
    const [articleUUID, setArticleUUID] = useState(dataId?.article_uuid);
    const [journalUUIDS, setJournalUUIDS] = useState(dataId?.journal_uuid);
    const journal = journalData.find(j => j.uuid === journalUUIDS);
    const dispatch = useDispatch();
    const handleCheckboxChange = (event) => {
        const value = event.target.value;
        const updatedOptions = selectedOptions.includes(value)
            ? selectedOptions.filter((item) => item !== value)
            : [...selectedOptions, value];
        setSelectedOptions(updatedOptions);
        setValue('anchor_ids', updatedOptions);
    };
    useEffect(() => {
        authorListData();
    }, []);
    const authorListData = async () => {
        try {
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE_URL}/admin/authorListByArticle/${articleUUID}`, {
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
            setAuthorList(data?.data);
        }
        catch (error) {
            toastFailed(error.message);
        }
    };
    const schema = yup
        .object({
        uuid: yup.string().notRequired().default(dataId.author_uuid),
        anchor_ids: yup.array().notRequired().default([]),
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });
    const onSubmit = async (payload) => {
        console.log("setSelectedOptions", setSelectedOptions);
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/setAuthorAnchorId`, {
                    method: 'POST',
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
                dispatch(authorList(1, 10, "", dataId.article_uuid, dataId.journal_uuid));
                console.log();
                navigate(`/author-list?data=${encodeURIComponent((btoa(JSON.stringify({ article_uuid: dataId.article_uuid, journal_uuid: dataId.journal_uuid }))))}`);
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", style: { lineHeight: "normal" }, children: [_jsxs("small", { children: [_jsx("b", { children: "Set Anchor Ids For" }), "\u00A0", _jsx("span", { style: { color: "green" }, children: dataId?.author_name })] }), _jsx("br", {}), _jsx("br", {}), _jsxs("small", { children: [_jsx("b", { children: "journal Name" }), _jsx("br", {}), _jsx("span", { children: dataId?.journal_name })] }), _jsx("br", {}), _jsx("br", {}), _jsxs("small", { children: [_jsx("b", { children: "Article Title :" }), _jsx("br", {}), _jsx("span", { children: dataId?.article_title })] })] }), _jsx(Link, { to: "/author-list", state: { journal_uuid: journalUUIDS, article_uuid: articleUUID }, children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [authorLists.map((option, index) => (_jsxs(_Fragment, { children: [_jsx("div", { children: _jsxs("label", { children: [_jsx("input", { type: "checkbox", value: option.uuid, checked: selectedOptions.includes(option.uuid), onChange: handleCheckboxChange }), "\u00A0\u00A0\u00A0", index + 1, option.author_name, ", ", _jsx("b", { children: "Department:" }), option.department] }) }, option.uuid), _jsx("br", {})] }))), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
