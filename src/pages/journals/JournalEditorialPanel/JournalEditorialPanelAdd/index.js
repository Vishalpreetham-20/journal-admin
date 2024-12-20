import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import TomSelect from "@/components/Base/TomSelect";
import { useState, useEffect } from "react";
import "@/styles/custom.css";
import { Base64 } from "@/utils/base64";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    // const journalData: JournalDataInterface = location.state;
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('journalUUID');
    const [journalData, setJournalData] = useState(JSON.parse(Base64.decode(encodedData)));
    const [editorialBoard, setEditoralsBoard] = useState([]);
    const [editorialChief, setEditoralsChief] = useState([]);
    const [editorialBoardList, setEditorialBoardList] = useState([]);
    const schema = yup
        .object({
        journal_uuid: yup.string().required('Journal uuid is required'),
        editor_in_chief_uuid: yup.array().min(1, "Editorial Chief is required").required("Editorial Chief is required"),
        editorial_board_uuid: yup.array().min(1, "Editorial Board is required").required("Editorial Board is required"),
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });
    useEffect(() => {
        setValue("editorial_board_uuid", editorialBoard);
    }, [editorialBoard]);
    useEffect(() => {
        setValue("editor_in_chief_uuid", editorialChief);
    }, [editorialChief]);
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
        const journalEditorialBoardDataGet = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journalEditorialpanelEdit/${journalData?.uuid}`, {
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
                console.log(data);
                setValue("journal_uuid", journalData.uuid);
                setValue("editorial_board_uuid", data?.data.editorial_board_uuid);
                setValue("editor_in_chief_uuid", data?.data.editor_in_chief_uuid);
                setEditoralsBoard(data?.data.editorial_board_uuid);
                setEditoralsChief(data?.data.editor_in_chief_uuid);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        journalEditorialBoardDataGet();
    }, []);
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journalEditorialpaneUpdate`, {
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
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", children: [_jsx("b", { style: { color: "green" }, children: journalData?.journal_name }), "  Add/Edit Editorial Panel"] }), _jsx(Link, { to: "/journals", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "last_name", className: "flex flex-col w-full sm:flex-row", children: ["Select Editorial Board ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(TomSelect, { ...register("editorial_board_uuid"), id: "post-form-3", value: editorialBoard, onChange: setEditoralsBoard, className: "w-full", multiple: true, children: editorialBoardList.map((item) => (_jsx("option", { value: item.uuid, children: item.name }, item.uuid))) }), errors.editorial_board_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.editorial_board_uuid.message === "string" &&
                                                                errors.editorial_board_uuid.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "last_name", className: "flex flex-col w-full sm:flex-row", children: ["Select Editorial in Chief ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(TomSelect, { ...register("editor_in_chief_uuid"), id: "post-form-3", value: editorialChief, onChange: setEditoralsChief, className: "w-full", multiple: true, children: editorialBoardList.map((item) => (_jsx("option", { value: item.uuid, children: item.name }, item.uuid))) }), errors.editor_in_chief_uuid && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.editor_in_chief_uuid.message === "string" &&
                                                                errors.editor_in_chief_uuid.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
