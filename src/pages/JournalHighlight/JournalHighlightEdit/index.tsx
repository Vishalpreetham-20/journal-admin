import {
    PreviewComponent,
    Preview,
} from "@/components/Base/PreviewComponent";
import {
    FormLabel,
    FormInput,
    FormSelect,
    FormTextarea
} from "@/components/Base/Form";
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
import { useState, useEffect, useRef } from "react";
import "@/styles/custom.css";
import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
import "react-image-upload/dist/index.css";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";

interface JournalDataInterface {
    _id: string,
    journal_name: string,
    uuid: string
}
interface FormData {
    journal_uuid?: string;
    highlight_name: string;
    highlight_content: string;
    image?: any;
    is_active: string;
}
interface FormEditData {
    journal_uuid: string;
    highlight_name: string;
    highlight_content: string;
    image: string;
    image_url: string;
    uuid: string;
    is_active: string;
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
    const navigate = useNavigate();
    const location = useLocation();
    const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
    const journalHighlightEditData: FormEditData = location.state;
    console.log(journalHighlightEditData,"journalHighlightEditData");
    
    const [journalHighlight, setJournalHighlight] = useState<string>('');
   const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            const images = containerRef.current.querySelectorAll("img");
            images.forEach((img) => {
                img.setAttribute("crossorigin", "anonymous");
            });
        }
    }, [journalHighlight]);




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
            } catch (error: any) {
                toastFailed(error.message);
            }
        }
        journalList();
        setJournalHighlight(journalHighlightEditData.highlight_content);
    }, [])



    const schema = yup
        .object({
            journal_uuid: yup.string().required('Journal  is required'),
            highlight_name: yup.string().required('Highlight name  is required'),
            highlight_content: yup.string().required("Highlight content is required"),
            image: yup.string().notRequired(),
            is_active: yup.string().required('Status is required')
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
        defaultValues: {
            journal_uuid: journalHighlightEditData.journal_uuid,
            highlight_name: journalHighlightEditData.highlight_name,
            highlight_content: journalHighlightEditData.highlight_content,
            image: journalHighlightEditData.image,
            is_active: journalHighlightEditData.is_active,
        },
    });

    const onSubmit = async (payload: FormData) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/JournalHighlightUpdate/${journalHighlightEditData.uuid}`, {
                    method: 'PuT',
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
                navigate("/journal-highlight")
            } catch (error: any) {
                toastFailed(error.message)
            }
        }
    };


    async function getImageFileObject(imageFile: FileUploaderProps) {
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
            setValue('image', data?.data?.image?.filename)
            toastSuccess(data?.message);

        } catch (error: any) {
            toastFailed(error.message);
        }
    }
    function runAfterImageDelete(file: FileUploaderProps) {
        console.log({ onDele: file });
        setValue('image', '')
    }





    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                            Journal Highlight Edit
                        </h2>
                        <Link to="/journal-highlight">
                            <Button variant="primary">
                                <Lucide icon="CornerUpLeft" />
                            </Button>
                        </Link>
                    </div>
                    <div className="p-5">
                        <Preview>
                            {/* BEGIN: Validation Form */}
                            <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                                <div className="grid grid-cols-12 gap-6 mt-5">
                                    {/** Journal  */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Journal <span className="text-danger">*</span>

                                            </FormLabel>
                                            <FormSelect
                                                {...register("journal_uuid")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.journal_uuid,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    setValue("journal_uuid", event.target.value);

                                                }}
                                            >
                                                <option>Select Journal Classification</option>
                                                {journalData.map((item) => (
                                                    <option
                                                        key={item.uuid}
                                                        value={item.uuid}
                                                        selected={(item.uuid === journalHighlightEditData.journal_uuid)}
                                                    >{item.journal_name}</option>
                                                ))}
                                            </FormSelect>

                                            {errors.journal_uuid && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_uuid.message === "string" &&
                                                        errors.journal_uuid.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Journal Highlight Name */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Journal Highlight Name <span className="text-danger">*</span>

                                            </FormLabel>
                                            <FormInput
                                                {...register("highlight_name")}
                                                id="validation-form-2"
                                                type="text"
                                                name="highlight_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_uuid,
                                                })}
                                                placeholder="Enter Journal Highlight Name"
                                            />

                                            {errors.highlight_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.highlight_name.message === "string" &&
                                                        errors.highlight_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Journal Highlight Content */}
                                    <div className="col-span-12 mt-5">
                                        <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                                            Journal Highlight Content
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
                                                data={journalHighlight}
                                                onChange={(event: any, editor: any) => {
                                                    const data = editor.getData();
                                                    setJournalHighlight(data);
                                                    setValue("highlight_content", data)
                                                }}

                                            />
                                            {errors.highlight_content && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.highlight_content.message === "string" &&
                                                        errors.highlight_content.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Journal Logo */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-6">
                                            <h1>Upload Journal Logo here</h1>
                                            <ImageUploader
                                                onFileAdded={(img) => getImageFileObject(img)}
                                                onFileRemoved={(img) => runAfterImageDelete(img)}
                                            />
                                            {errors.image && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.image.message === "string" &&
                                                        errors.image.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Previous uploaded image */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-6">
                                            <p>Previous uploaded image</p>
                                            <img src={journalHighlightEditData?.image_url} crossOrigin="anonymous" />
                                        </div>
                                    </div>
                                    {/* Is Active */}

                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="is_active"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Status<span className="text-danger">*</span>
                                            </FormLabel>

                                            <FormSelect
                                                {...register("is_active")}
                                                className="w-full mt-3 !box sm:mt-0"
                                                defaultValue={journalHighlightEditData.is_active ? "true" : "false"}
                                                onChange={(event) => { setValue("is_active", event.target.value) }}
                                            >
                                                <option>Change Status</option>
                                                <option value="true">Active</option>
                                                <option value="false">Inactive</option>
                                            </FormSelect>
                                            {errors.is_active && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.is_active.message === "string" &&
                                                        errors.is_active.message}
                                                </div>
                                            )}
                                        </div>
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