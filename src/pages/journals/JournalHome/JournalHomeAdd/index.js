import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput } from "@/components/Base/Form";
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
import TomSelect from "@/components/Base/TomSelect";
import { useState, useEffect } from "react";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import "@/styles/custom.css";
import { Base64 } from "@/utils/base64";
function Main() {
    const location = useLocation();
    // const journalData: JournalDataInterface = location.state;
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('journalUUID');
    const [journalData, setJournalData] = useState(JSON.parse(Base64.decode(encodedData)));
    const [editorialBoardList, setEditorialBoardList] = useState([]);
    const [editoral, setEditorals] = useState([]);
    const [manuscriptData, setManuScriptData] = useState('');
    const [hindexDescriptionData, setHindexDescriptionData] = useState('');
    const [aboutJournalData, setAboutJournalData] = useState('');
    useEffect(() => {
        if (encodedData) {
            const decodedData = Base64.decode(encodedData);
            setJournalData(JSON.parse(decodedData));
        }
    }, [encodedData]);
    const schema = yup
        .object({
        journal_uuid: yup.string().required('Journal uuid is required'),
        h_index: yup.string().required('H-indexis required'),
        city_score: yup.string().required('CITY SCORE is required'),
        impact_factor: yup.string().required('Impact factor is required'),
        publication_time: yup.string().required('Publication Time required'),
        processing_time: yup.string().required('Processing_time is required'),
        editorial_board_uuid: yup.array().min(1, "Editorial Board is required").required("Editorial Board is required"),
        submit_manuscript: yup.string().required('Submit manuscript is required'),
        h_index_description: yup.string().required('H-index Description is required'),
        about_journal: yup.string().required("About Journal is required")
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });
    useEffect(() => {
        setValue('editorial_board_uuid', editoral);
    }, [editoral]);
    useEffect(() => {
        const editorialBoard = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/editorialBoardListDropdown`, {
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
                setEditorialBoardList(data?.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        editorialBoard();
        const journalHomeDataGet = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journalHomeEdit/${journalData?.uuid}`, {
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
                console.log("DATA:", data);
                setValue("journal_uuid", journalData.uuid);
                // setValue("h_index", data?.data.h_index);
                // setValue("city_score", data?.data.city_score);
                // setValue("impact_factor", data?.data.impact_factor);
                // setValue("publication_time", data?.data.publication_time);
                // setValue("processing_time", data?.data.processing_time);
                // setValue("editorial_board_uuid", data?.data.editorial_board_uuid);
                // setValue("submit_manuscript", data?.data.submit_manuscript);
                // setValue("h_index_description", data?.data.h_index_description);
                // setValue("about_journal", data?.data.about_journal);
                // setManuScriptData(data?.data.submit_manuscript)
                // setHindexDescriptionData(data?.data.h_index_description)
                // setAboutJournalData(data?.data.about_journal)
                // setEditorals(data?.data.editorial_board_uuid)
                if (data && Object.keys(data.data).length > 0 && data.data) {
                    setValue("h_index", data.data.h_index);
                    setValue("city_score", data.data.city_score);
                    setValue("impact_factor", data.data.impact_factor);
                    setValue("publication_time", data.data.publication_time);
                    setValue("processing_time", data.data.processing_time);
                    setValue("editorial_board_uuid", data.data.editorial_board_uuid);
                    setValue("submit_manuscript", data.data.submit_manuscript);
                    setValue("h_index_description", data.data.h_index_description);
                    setValue("about_journal", data.data.about_journal);
                    setManuScriptData(data.data.submit_manuscript);
                    setHindexDescriptionData(data.data.h_index_description);
                    setAboutJournalData(data.data.about_journal);
                    setEditorals(data.data.editorial_board_uuid);
                }
                else {
                    setValue("h_index", "");
                    setValue("city_score", "");
                    setValue("impact_factor", "");
                    setValue("publication_time", "");
                    setValue("processing_time", "");
                    setValue("editorial_board_uuid", []);
                    setValue("submit_manuscript", "");
                    setValue("h_index_description", "");
                    setValue("about_journal", "");
                    setManuScriptData("");
                    setHindexDescriptionData("");
                    setAboutJournalData("");
                    setEditorals([]);
                }
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        journalHomeDataGet();
    }, []);
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journalHomeUpdate`, {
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
                navigate("/journals");
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", children: [_jsx("b", { style: { color: "green" }, children: journalData?.journal_name }), "  Add/Edit Home Content"] }), _jsx(Link, { to: "/journals", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "last_name", className: "flex flex-col w-full sm:flex-row", children: ["Select Editorial Board ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(TomSelect, { ...register("editorial_board_uuid"), id: "post-form-3", value: editoral, onChange: setEditorals, className: "w-full", multiple: true, children: editorialBoardList.map((item) => (_jsx("option", { value: item.uuid, children: item.name }, item.uuid))) }), errors.editorial_board_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.editorial_board_uuid.message === "string" &&
                                                                errors.editorial_board_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "h_index", className: "flex flex-col w-full sm:flex-row", children: ["H-index ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("h_index"), id: "h_index", type: "text", name: "h_index", className: clsx({
                                                                "border-danger": errors.h_index,
                                                            }), placeholder: "Enter Journal H-index" }), errors.h_index && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.h_index.message === "string" &&
                                                                errors.h_index.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "city_score", className: "flex flex-col w-full sm:flex-row", children: ["Cite Score ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("city_score"), id: "city_score", type: "text", name: "city_score", className: clsx({
                                                                "border-danger": errors.city_score,
                                                            }), placeholder: "Enter Journal Cite Score" }), errors.city_score && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.city_score.message === "string" &&
                                                                errors.city_score.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "impact_factor", className: "flex flex-col w-full sm:flex-row", children: ["Impact Factor ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("impact_factor"), id: "impact_factor", type: "text", name: "impact_factor", className: clsx({
                                                                "border-danger": errors.impact_factor,
                                                            }), placeholder: "Enter Journal Impact Factor" }), errors.impact_factor && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.impact_factor.message === "string" &&
                                                                errors.impact_factor.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "publication_time", className: "flex flex-col w-full sm:flex-row", children: ["Publication Time ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("publication_time"), id: "publication_time", type: "text", name: "publication_time", className: clsx({
                                                                "border-danger": errors.publication_time,
                                                            }), placeholder: "Enter Journal Publication Time" }), errors.publication_time && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.publication_time.message === "string" &&
                                                                errors.publication_time.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "processing_time", className: "flex flex-col w-full sm:flex-row", children: ["Processing Time ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("processing_time"), id: "processing_time", type: "text", name: "processing_time", className: clsx({
                                                                "border-danger": errors.processing_time,
                                                            }), placeholder: "Enter Journal Processing Time" }), errors.processing_time && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.processing_time.message === "string" &&
                                                                errors.processing_time.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsxs("div", { className: "col-span-12 intro-y lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Submit Manuscript", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: manuscriptData, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setManuScriptData(data);
                                                                    setValue("submit_manuscript", data);
                                                                } }), errors.submit_manuscript && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.submit_manuscript.message === "string" &&
                                                                    errors.submit_manuscript.message }))] })] }), _jsxs("div", { className: "col-span-12 intro-y lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["H-index Description", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: hindexDescriptionData, onChange: (event, editor) => {
                                                                    const data = editor.getData();
                                                                    setHindexDescriptionData(data);
                                                                    setValue("h_index_description", data);
                                                                } }), errors.h_index_description && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.h_index_description.message === "string" &&
                                                                    errors.h_index_description.message }))] })] })] }), _jsxs("div", { className: "col-span-12 mt-5", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["About Journal", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs("div", { className: "editor-wrapper", children: [_jsx(CKEditor, { editor: ClassicEditor, data: aboutJournalData, onChange: (event, editor) => {
                                                            const data = editor.getData();
                                                            setAboutJournalData(data);
                                                            setValue("about_journal", data);
                                                        } }), errors.about_journal && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.about_journal.message === "string" &&
                                                            errors.about_journal.message }))] })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
