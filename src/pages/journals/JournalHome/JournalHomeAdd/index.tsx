import {
    PreviewComponent,
    Preview,
} from "@/components/Base/PreviewComponent";
import {
    FormLabel,
    FormInput,
    FormSelect
} from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import TomSelect from "@/components/Base/TomSelect";
import { useState, useEffect, useRef } from "react";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";
import "@/styles/custom.css";
import { Base64 } from "@/utils/base64";

interface JournalDataInterface {
    journal_name: string;
    uuid: string;
}

interface EditorialBoardData {
    uuid: string,
    name: string
}

interface FormData {
    journal_uuid: string,
    // h_index: string,
    // city_score: string,
    // impact_factor: string,
    publication_time: string,
    // processing_time: string,
    // editorial_board_uuid: any,
    // submit_manuscript: string,
    // h_index_description: string,
    about_journal: string
}

// Custom Upload Adapter Plugin
function MyCustomUploadAdapterPlugin(editor: { plugins: { get: (arg0: string) => { (): any; new(): any; createUploadAdapter: (loader: any) => MyUploadAdapter; }; }; }) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader: any) => {
        return new MyUploadAdapter(loader);
    };
}

// Implementation of Upload Adapter
class MyUploadAdapter {
    loader: any;
    constructor(loader: any) {
        this.loader = loader;
    }

    upload() {
        return this.loader.file
            .then((file: string | Blob) => {
                return new Promise((resolve, reject) => {
                    const formData = new FormData();
                    formData.append('upload', file);

                    fetch(`${API_BASE_URL}/upload/editorimage`, {
                        method: 'POST',
                        body: formData,
                    })
                        .then((response) => response.json())
                        .then((data) => {
                            console.log(data.url)
                            resolve({
                                default: data.url, // Ensure your API responds with the uploaded file URL
                            });
                        })
                        .catch((error) => {
                            reject(error);
                        });
                });
            });
    }

    abort() {
        // Handle the abort logic if necessary
    }
}

// Custom Headings Plugin
function MyCustomHeadingsPlugin(editor: { config: { set: (arg0: string, arg1: any) => void; }; }) {
    // Define custom heading options
    const headingOptions = [
        { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
        { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
        { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
        { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' },
        // { model: 'heading4', view: 'h4', title: 'Heading 4', class: 'ck-heading_heading4' },

    ];

    // Set the heading options in the editor configuration
    editor.config.set('heading.options', headingOptions);
}

function Main() {
    const location = useLocation();
    // const journalData: JournalDataInterface = location.state;


    const navigate = useNavigate();

    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('journalUUID');
    const [journalData, setJournalData] = useState(JSON.parse(Base64.decode(encodedData)));
    const [editorialBoardList, setEditorialBoardList] = useState<EditorialBoardData[]>([]);
    const [editoral, setEditorals] = useState<string[]>([]);
    const [manuscriptData, setManuScriptData] = useState<string>('');
    const [hindexDescriptionData, setHindexDescriptionData] = useState<string>('');
    const [aboutJournalData, setAboutJournalData] = useState<string>('');

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            const images = containerRef.current.querySelectorAll("img");
            images.forEach((img) => {
                img.setAttribute("crossorigin", "anonymous");
            });
        }
    }, [hindexDescriptionData, manuscriptData, aboutJournalData]);

    useEffect(() => {
        if (encodedData) {
            const decodedData = Base64.decode(encodedData);
            setJournalData(JSON.parse(decodedData));
        }
    }, [encodedData]);
    const schema = yup
        .object({
            journal_uuid: yup.string().required('Journal uuid is required'),
            h_index: yup.string(),
            city_score: yup.string(),
            impact_factor: yup.string(),
            publication_time: yup.string().required('Publication Time required'),
            processing_time: yup.string(),
            editorial_board_uuid: yup.array(),
            submit_manuscript: yup.string(),
            h_index_description: yup.string(),
            about_journal: yup.string().required("About Journal is required")
        })
        .required();

    const {
        register,
        handleSubmit,
        trigger,
        setValue,
        formState: { errors },
    } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),

    });

    useEffect(() => {
        setValue('editorial_board_uuid', editoral);
    }, [editoral])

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
            } catch (error: any) {
                toastFailed(error.message)
            }
        };
        editorialBoard()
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
                console.log("DATA:", data)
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
                } else {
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
            } catch (error: any) {
                toastFailed(error.message)
            }
        }
        journalHomeDataGet()
    }, [])

    const onSubmit = async (payload: FormData) => {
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
                toastSuccess(data?.message)
                navigate("/journals")
            } catch (error: any) {
                toastFailed(error.message)
            }
        }
    };



    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                            <b style={{ color: "green" }}>{journalData?.journal_name}</b>  Add/Edit Home Content
                        </h2>
                        <Link to="/journals">
                            <Button variant="primary">
                                <Lucide icon="CornerUpLeft" />
                            </Button>
                        </Link>
                    </div>
                    <div className="p-5" ref={containerRef}>
                        <Preview>
                            {/* BEGIN: Validation Form */}
                            <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                                <div className="grid grid-cols-12 gap-6 mt-5">
                                    {/* Editorial Board Select */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Select Editorial Board
                                            </FormLabel>
                                            <TomSelect
                                                {...register("editorial_board_uuid")}
                                                id="post-form-3"
                                                value={editoral}
                                                onChange={setEditorals}
                                                className="w-full"
                                                multiple
                                            >

                                                {editorialBoardList.map((item) => (
                                                    <option key={item.uuid} value={item.uuid}>{item.name}</option>
                                                ))}
                                                {/* <option value="1">Horror</option>
                                                <option value="2">Sci-fi</option>
                                                <option value="3">Action</option>
                                                <option value="4">Drama</option>
                                                <option value="5">Comedy</option> */}
                                            </TomSelect>
                                            {errors.editorial_board_uuid && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.editorial_board_uuid.message === "string" &&
                                                        errors.editorial_board_uuid.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* H-index */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="h_index"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                H-index
                                            </FormLabel>
                                            <FormInput
                                                {...register("h_index")}
                                                id="h_index"
                                                type="text"
                                                name="h_index"
                                                className={clsx({
                                                    "border-danger": errors.h_index,
                                                })}
                                                placeholder="Enter Journal H-index"
                                            />
                                            {errors.h_index && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.h_index.message === "string" &&
                                                        errors.h_index.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Cite Score */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="city_score"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Cite Score
                                            </FormLabel>
                                            <FormInput
                                                {...register("city_score")}
                                                id="city_score"
                                                type="text"
                                                name="city_score"
                                                className={clsx({
                                                    "border-danger": errors.city_score,
                                                })}
                                                placeholder="Enter Journal Cite Score"
                                            />
                                            {errors.city_score && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.city_score.message === "string" &&
                                                        errors.city_score.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Imapct Factor */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="impact_factor"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Impact Factor
                                            </FormLabel>
                                            <FormInput
                                                {...register("impact_factor")}
                                                id="impact_factor"
                                                type="text"
                                                name="impact_factor"
                                                className={clsx({
                                                    "border-danger": errors.impact_factor,
                                                })}
                                                placeholder="Enter Journal Impact Factor"
                                            />
                                            {errors.impact_factor && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.impact_factor.message === "string" &&
                                                        errors.impact_factor.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Publication Time */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="publication_time"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Publication Time <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("publication_time")}
                                                id="publication_time"
                                                type="text"
                                                name="publication_time"
                                                className={clsx({
                                                    "border-danger": errors.publication_time,
                                                })}
                                                placeholder="Enter Journal Publication Time"
                                            />
                                            {errors.publication_time && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.publication_time.message === "string" &&
                                                        errors.publication_time.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Processing Time */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="processing_time"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Processing Time
                                            </FormLabel>
                                            <FormInput
                                                {...register("processing_time")}
                                                id="processing_time"
                                                type="text"
                                                name="processing_time"
                                                className={clsx({
                                                    "border-danger": errors.processing_time,
                                                })}
                                                placeholder="Enter Journal Processing Time"
                                            />
                                            {errors.processing_time && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.processing_time.message === "string" &&
                                                        errors.processing_time.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>



                                </div>
                                <div className="grid grid-cols-12 gap-6 mt-5">
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                                            Submit Manuscript
                                        </FormLabel>
                                        <div className="editor-wrapper">
                                        <style>
                                                {`
                                                    /* Nuclear approach to force blue links in CKEditor */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a,
                                                    .editor-wrapper .ck-editor__editable[contenteditable="true"] a,
                                                    .editor-wrapper .ck-content[contenteditable="true"] a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                      .editor-wrapper .ck-content a,
                                                      .editor-wrapper .ck-content a * {
                                                        color: #0066cc !important;
                                                       text-decoration: underline !important;
                                                    }  
                                                    
                                                    /* Override any parent element colors */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force blue color for any link with href */
                                                    .editor-wrapper .ck-editor__editable a[href],
                                                    .editor-wrapper .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[href] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Target specific elements that might inherit colors */
                                                    .editor-wrapper .ck-editor__editable p a,
                                                    .editor-wrapper .ck-content p a,
                                                    .editor-wrapper .ck-editor__editable div a,
                                                    .editor-wrapper .ck-content div a,
                                                    .editor-wrapper .ck-editor__editable span a,
                                                    .editor-wrapper .ck-content span a,
                                                    .editor-wrapper .ck-editor__editable li a,
                                                    .editor-wrapper .ck-content li a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Hover states */
                                                    .editor-wrapper .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-editor__editable * a:hover,
                                                    .editor-wrapper .ck-content * a:hover {
                                                        color: #0052a3 !important;
                                                    }
                                                    
                                                    /* Visited states */
                                                    .editor-wrapper .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-editor__editable * a:visited,
                                                    .editor-wrapper .ck-content * a:visited {
                                                        color: #0066cc !important;
                                                    }
                                                    
                                                    /* Final override for any remaining cases */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Additional aggressive selectors for dark text */
                                                    .editor-wrapper .ck-editor__editable a[data-link-color="blue"],
                                                    .editor-wrapper .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[data-link-color="blue"] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force override for any inherited colors from parent elements */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Override any CSS custom properties */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                `}
                                            </style>
                                            <CKEditor
                                                config={{
                                                    extraPlugins: [MyCustomUploadAdapterPlugin, MyCustomHeadingsPlugin], // Custom plugin
                                                    toolbar: {
                                                        items: [
                                                            'undo', 'redo',
                                                            '|',
                                                            'heading',
                                                            '|',
                                                            'bold',
                                                            'italic',
                                                            'strikethrough',
                                                            'underline',
                                                            // 'code',
                                                            'subscript', // Add Subscript
                                                            'superscript', // Optional
                                                            '|',
                                                            'alignment',
                                                            'link',
                                                            'bulletedList',
                                                            'numberedList',
                                                            'blockQuote',
                                                            '|',
                                                            'insertTable',
                                                            // 'tableColumn',
                                                            // 'tableRow',
                                                            // 'mergeTableCells',
                                                            '|',
                                                            'mediaEmbed',
                                                            'imageUpload',
                                                        ],
                                                    },
                                                }}
                                                editor={ClassicExtended}
                                                data={manuscriptData}
                                                onChange={(event: any, editor: any) => {
                                                    const data = editor.getData();
                                                    setManuScriptData(data);
                                                    setValue("submit_manuscript", data)
                                                }}
                                            />
                                            {errors.submit_manuscript && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.submit_manuscript.message === "string" &&
                                                        errors.submit_manuscript.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                                            H-index Description
                                        </FormLabel>
                                        <div className="editor-wrapper">
                                        <style>
                                                {`
                                                    /* Nuclear approach to force blue links in CKEditor */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a,
                                                    .editor-wrapper .ck-editor__editable[contenteditable="true"] a,
                                                    .editor-wrapper .ck-content[contenteditable="true"] a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                      .editor-wrapper .ck-content a,
                                                      .editor-wrapper .ck-content a * {
                                                        color: #0066cc !important;
                                                       text-decoration: underline !important;
                                                    }  
                                                    
                                                    /* Override any parent element colors */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force blue color for any link with href */
                                                    .editor-wrapper .ck-editor__editable a[href],
                                                    .editor-wrapper .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[href] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Target specific elements that might inherit colors */
                                                    .editor-wrapper .ck-editor__editable p a,
                                                    .editor-wrapper .ck-content p a,
                                                    .editor-wrapper .ck-editor__editable div a,
                                                    .editor-wrapper .ck-content div a,
                                                    .editor-wrapper .ck-editor__editable span a,
                                                    .editor-wrapper .ck-content span a,
                                                    .editor-wrapper .ck-editor__editable li a,
                                                    .editor-wrapper .ck-content li a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Hover states */
                                                    .editor-wrapper .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-editor__editable * a:hover,
                                                    .editor-wrapper .ck-content * a:hover {
                                                        color: #0052a3 !important;
                                                    }
                                                    
                                                    /* Visited states */
                                                    .editor-wrapper .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-editor__editable * a:visited,
                                                    .editor-wrapper .ck-content * a:visited {
                                                        color: #0066cc !important;
                                                    }
                                                    
                                                    /* Final override for any remaining cases */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Additional aggressive selectors for dark text */
                                                    .editor-wrapper .ck-editor__editable a[data-link-color="blue"],
                                                    .editor-wrapper .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[data-link-color="blue"] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force override for any inherited colors from parent elements */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Override any CSS custom properties */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                `}
                                            </style>
                                            <CKEditor
                                                config={{
                                                    extraPlugins: [MyCustomUploadAdapterPlugin, MyCustomHeadingsPlugin], // Custom plugin
                                                    toolbar: {
                                                        items: [
                                                            'undo', 'redo',
                                                            '|',
                                                            'heading',
                                                            '|',
                                                            'bold',
                                                            'italic',
                                                            'strikethrough',
                                                            'underline',
                                                            // 'code',
                                                            'subscript', // Add Subscript
                                                            'superscript', // Optional
                                                            '|',
                                                            'alignment',
                                                            'link',
                                                            'bulletedList',
                                                            'numberedList',
                                                            'blockQuote',
                                                            '|',
                                                            'insertTable',
                                                            // 'tableColumn',
                                                            // 'tableRow',
                                                            // 'mergeTableCells',
                                                            '|',
                                                            'mediaEmbed',
                                                            'imageUpload',
                                                        ],
                                                    },
                                                }}
                                                editor={ClassicExtended}
                                                data={hindexDescriptionData}
                                                onChange={(event: any, editor: any) => {
                                                    const data = editor.getData();
                                                    setHindexDescriptionData(data);
                                                    setValue("h_index_description", data)
                                                }}

                                            />
                                            {errors.h_index_description && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.h_index_description.message === "string" &&
                                                        errors.h_index_description.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-12 mt-5">
                                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                                        About Journal<span className="text-danger">*</span>
                                    </FormLabel>
                                    <div className="editor-wrapper">
                                    <style>
                                                {`
                                                    /* Nuclear approach to force blue links in CKEditor */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a,
                                                    .editor-wrapper .ck-editor__editable[contenteditable="true"] a,
                                                    .editor-wrapper .ck-content[contenteditable="true"] a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                      .editor-wrapper .ck-content a,
                                                      .editor-wrapper .ck-content a * {
                                                        color: #0066cc !important;
                                                       text-decoration: underline !important;
                                                    }  
                                                    
                                                    /* Override any parent element colors */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force blue color for any link with href */
                                                    .editor-wrapper .ck-editor__editable a[href],
                                                    .editor-wrapper .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[href] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Target specific elements that might inherit colors */
                                                    .editor-wrapper .ck-editor__editable p a,
                                                    .editor-wrapper .ck-content p a,
                                                    .editor-wrapper .ck-editor__editable div a,
                                                    .editor-wrapper .ck-content div a,
                                                    .editor-wrapper .ck-editor__editable span a,
                                                    .editor-wrapper .ck-content span a,
                                                    .editor-wrapper .ck-editor__editable li a,
                                                    .editor-wrapper .ck-content li a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Hover states */
                                                    .editor-wrapper .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-editor__editable * a:hover,
                                                    .editor-wrapper .ck-content * a:hover {
                                                        color: #0052a3 !important;
                                                    }
                                                    
                                                    /* Visited states */
                                                    .editor-wrapper .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-editor__editable * a:visited,
                                                    .editor-wrapper .ck-content * a:visited {
                                                        color: #0066cc !important;
                                                    }
                                                    
                                                    /* Final override for any remaining cases */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Additional aggressive selectors for dark text */
                                                    .editor-wrapper .ck-editor__editable a[data-link-color="blue"],
                                                    .editor-wrapper .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[data-link-color="blue"] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force override for any inherited colors from parent elements */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Override any CSS custom properties */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                `}
                                            </style>
                                        <CKEditor
                                            config={{
                                                extraPlugins: [MyCustomUploadAdapterPlugin, MyCustomHeadingsPlugin], // Custom plugin
                                                toolbar: {
                                                    items: [
                                                        'undo', 'redo',
                                                        '|',
                                                        'heading',
                                                        '|',
                                                        'bold',
                                                        'italic',
                                                        'strikethrough',
                                                        'underline',
                                                        // 'code',
                                                        'subscript', // Add Subscript
                                                        'superscript', // Optional
                                                        '|',
                                                        'alignment',
                                                        'link',
                                                        'bulletedList',
                                                        'numberedList',
                                                        'blockQuote',
                                                        '|',
                                                        'insertTable',
                                                        // 'tableColumn',
                                                        // 'tableRow',
                                                        // 'mergeTableCells',
                                                        '|',
                                                        'mediaEmbed',
                                                        'imageUpload',
                                                    ],
                                                },
                                            }}
                                            editor={ClassicExtended}
                                            data={aboutJournalData}
                                            onChange={(event: any, editor: any) => {
                                                const data = editor.getData();
                                                setAboutJournalData(data);
                                                setValue("about_journal", data)
                                            }}

                                        />
                                        {errors.about_journal && (
                                            <div className="mt-2 text-danger">
                                                {typeof errors.about_journal.message === "string" &&
                                                    errors.about_journal.message}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-12 gap-6 mt-5">
                                    <div className="col-span-12 intro-y lg:col-span-6"></div>
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <Button variant="primary" type="submit" className="mt-5">
                                            Submit
                                        </Button>
                                    </div>
                                </div>
                            </form>
                            {/* END: Validation Form */}
                        </Preview>
                    </div>
                </>
            </PreviewComponent>
            {/* END: Form Validation */}
        </>
    );
}

export default Main;