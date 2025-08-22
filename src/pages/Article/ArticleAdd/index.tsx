import {
    PreviewComponent,
    Preview,
} from "@/components/Base/PreviewComponent";
import {
    FormLabel,
    FormInput,
    FormSelect,
    FormTextarea,

} from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import TomSelect from "@/components/Base/TomSelect";
import { useState, useEffect, useRef } from "react";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";
import "@/styles/custom.css";


interface JournalDataInterface {
    _id: string,
    journal_name: string,
    uuid: string,
    issue_type: string
}
interface FormData {
    journal_uuid?: string;
    // volume_issue_uuid?: string;
    // article_type_uuid?: string;
    // article_access_types?: string;
    issue_type: string;
    // month: string;
    year: string;
    // journal_short_name: string;
    article_title: string;
    // slug: string;
    // keyword: string;
    // related_journal_highlights?: any;
    // author_name: string;
    // abstract: string;
    // start_page_number: string;
    // end_page_number: string;
    // received_date: string;
    // manuscript_number: string;
    // editor_assigned: string;
    // pre_qc_number: string;
    // reviewed_date: string;
    // qc_number: string;
    // revised_date: string;
    // revised_manuscript_number: string;
    // accepted_date?: any;
    // published_date: string;
    // article_citation: string;
    // article_copyright: string;
    // sources_of_funding?: any;
    // competing_interests?: string;
    // supplimentory_file?: any;
    // article_old_id?: any;
    // old_pdf_name?: any;
    // image?: any;
}

interface volumeIssueInterface {
    _id: string,
    issue_type: string,
    volume: string,
    issue: string,
    title: string,
    uuid: string
}
interface articleTypeInterface {
    _id: string,
    name: string,
    uuid: string
}

interface journalHighlightInterface {
    _id: string,
    highlight_name: string,
    uuid: string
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
    const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
    const [phone, setPhone] = useState("");
    const [abstractData, setAbstractData] = useState<string>('');
    const [keywordData, setKeywordData] = useState<string>('');
    const [journalId, setJournalId] = useState<string>("undefined");
    const [volumeIssueData, setVolumeIssueData] = useState<volumeIssueInterface[]>([]);
    const [articleTypeData, setArticleTypeData] = useState<articleTypeInterface[]>([]);
    const [journalHightLightData, setJournalHighlightData] = useState<journalHighlightInterface[]>([]);
    const [selectIssue, setSelectIssue] = useState<string>('regular')
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            const images = containerRef.current.querySelectorAll("img");
            images.forEach((img) => {
                img.setAttribute("crossorigin", "anonymous");
            });
        }
    }, [abstractData]);

    const [slug, setSlug] = useState<string>("");

    const slugify = (text: string) => {
        return text
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-')
            .replace(/--+/g, '-')
            .replace(/^-|-$/g, '');
    }

    const slugGenerate = (event: any) => {
        setSlug(slugify(event.target.value));
        setValue('slug', slug);
    }


    const months = [
        { key: 0, value: "January" },
        { key: 1, value: "February" },
        { key: 2, value: "March" },
        { key: 3, value: "April" },
        { key: 4, value: "May" },
        { key: 5, value: "June" },
        { key: 6, value: "July" },
        { key: 7, value: "August" },
        { key: 8, value: "September" },
        { key: 9, value: "October" },
        { key: 10, value: "November" },
        { key: 11, value: "December" }
    ];
    const years = Array.from({ length: 51 }, (v, i) => ({
        key: 2000 + i,
        value: 2000 + i
    }));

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
    }, [])

    const volumeIssueList = async () => {

        if (journalId != "undefined" && journalId != "") {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/articleVolumeAndissueDropdownList/${journalId}?issue_type=${selectIssue}`, {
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
                setVolumeIssueData(data?.data);
            } catch (error: any) {
                toastFailed(error.message);
            }
        }
    }

    const articleTypeList = async () => {
        try {
            if (journalId != "undefined" && journalId != "") {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/articleTypeDropdpwn/${journalId}`, {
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
                setArticleTypeData(data?.data);
            }
        } catch (error: any) {
            toastFailed(error.message);
        }
    }

    // useEffect(() => {
    //     if (journalId != "undefined" && journalId != "") {

    //         volumeIssueList();
    //         articleTypeList();

    //         const journalHighlightList = async () => {
    //             try {
    //                 const accessToken = localStorage.getItem('accessToken');
    //                 const response = await fetch(`${API_BASE_URL}/admin/journalHighlight/dropdownList/${journalId}`, {
    //                     method: 'GET',
    //                     headers: {
    //                         'authorization': `Bearer ${accessToken}`
    //                     }
    //                 });

    //                 if (!response.ok) {
    //                     const errorMessage = await response.text();
    //                     throw new Error(JSON.parse(errorMessage).message);
    //                 }
    //                 const data = await response.json();
    //                 setJournalHighlightData(data?.data);
    //             } catch (error: any) {
    //                 toastFailed(error.message);
    //             }
    //         }
    //         journalHighlightList();
    //     }
    // }, [journalId])

    useEffect(() => {
        if (journalId && journalId !== "undefined") {
            volumeIssueList();
            articleTypeList();
            const journalHighlightList = async () => {
                try {
                    const accessToken = localStorage.getItem('accessToken');
                    const response = await fetch(`${API_BASE_URL}/admin/journalHighlight/dropdownList/${journalId}`, {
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
                    setJournalHighlightData(data?.data);
                } catch (error: any) {
                    toastFailed(error.message);
                }
            };
            journalHighlightList();
        }
    }, [journalId, selectIssue]); //

    const schema = yup
        .object({
            journal_uuid: yup.string().required('Journal  is required'),
            issue_type: yup.string().required('issue type is required'),
            volume_issue_uuid: yup.string().required("volume & issue is required"),
            article_type_uuid: yup.string(),
            article_access_types: yup.string(),
            month: yup.string(),
            year: yup.string().required(),
            journal_short_name: yup.string(),
            article_title: yup.string().required("Article title is required"),
            keyword: yup.string(),
            slug: yup.string(),
            related_journal_highlights: yup
                .array()
                .nullable()
                .transform((value) => {
                    return Array.isArray(value) ? value : [];
                }),
            author_name: yup.string(),
            abstract: yup.string(),
            start_page_number: yup.string(),
            end_page_number: yup.string(),
            received_date: yup.string(),
            manuscript_number: yup.string(),
            editor_assigned: yup.string(),
            pre_qc_number: yup.string(),
            reviewed_date: yup.string(),
            qc_number: yup.string(),
            revised_date: yup.string(),
            revised_manuscript_number: yup.string(),
            accepted_date: yup.string().notRequired(),
            published_date: yup.string(),
            article_citation: yup.string(),
            article_copyright: yup.string(),
            sources_of_funding: yup.string().notRequired(),
            // competing_interests : yup.string().required("competing interests is required."),
            competing_interests: yup.string(),
            supplimentory_file: yup.string().notRequired(),
            article_old_id: yup.string().notRequired(),
            old_pdf_name: yup.string().notRequired(),
            image: yup.string().notRequired()
        })
        .required();

    const {
        register,
        handleSubmit,
        trigger,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const selectedJournals = watch("related_journal_highlights");
    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = event.target;
        if (checked) {
            setValue("related_journal_highlights", [...selectedJournals || [], value]);
        } else {
            setValue("related_journal_highlights", Array.isArray(selectedJournals)
                ? selectedJournals.filter(uuid => uuid !== value)
                : []);
        }
    };

    const onSubmit = async (payload: FormData) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/ArticleAdd`, {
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
                navigate("/article-list")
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

    const handlePhoneChange = (value: any) => {
        setPhone(value);
    };

    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                            Articles Add
                        </h2>
                        <Link to="/article-list">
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
                                                    setJournalId(event.target.value);
                                                }}
                                            >
                                                <option>Select Journal Classification</option>
                                                {journalData.map((item) => (
                                                    <option key={item.uuid} value={item.uuid}>{item.journal_name}</option>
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


                                    {/* issue type */}

                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Issue Type

                                            </FormLabel>
                                            <FormSelect
                                                {...register("issue_type")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.issue_type,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    setValue("issue_type", event.target.value);
                                                    setSelectIssue(event.target.value);

                                                }}

                                            >
                                                <option>Issue Type </option>
                                                <option key="regular" value="regular">Regular</option>
                                                <option key="special" value="special">Special</option>
                                            </FormSelect>

                                            {errors.article_access_types && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.article_access_types.message === "string" &&
                                                        errors.article_access_types.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/** Volume & Issue */}
                                    <div className="col-span-12 intro-y lg:col-span-6">

                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                {selectIssue === "special" ? <option>Select Special Title &nbsp;&nbsp;</option> : <option>  Select Volume & Issue &nbsp;&nbsp;</option>}
                                                {/* <Link to="/articles-volume-and-issue-add">
                                                 <span style={{color:"#0d65ff", fontSize:10,cursor: "pointer"}}> + ADD New Voume & issue (OR) Special issues Title &gt;&gt;</span>
                                                </Link> */}
                                                <a href="/articles-volume-and-issue-add" target="_blank" rel="noopener noreferrer">
                                                    <span style={{ color: "#0d65ff", fontSize: 10, cursor: "pointer" }}> + ADD New Volume & Issue (OR) Special Issues Title &gt;&gt;</span>
                                                </a>
                                            </FormLabel>
                                            <div className="grid grid-cols-12 gap-6 mt-5">
                                                <div className="col-span-9 intro-y lg:col-span--5">
                                                    <div className="input-form lg:col-span-6">
                                                        <FormSelect
                                                            {...register("volume_issue_uuid")}
                                                            formSelectSize="sm"
                                                            className={clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.volume_issue_uuid,
                                                            })}
                                                            aria-label=".form-select-lg example"
                                                            id="validation-form-1"
                                                            onChange={(event) => {
                                                                setValue("volume_issue_uuid", event.target.value);

                                                            }}
                                                        >
                                                            {selectIssue === "special" ? <option>Select Special Title</option> : <option>Select Volume & Issue</option>}
                                                            {volumeIssueData.map((item) => (
                                                                <>
                                                                    {item.issue_type !== "special" && <option key={item.uuid} value={item.uuid}>volume {item.volume} & Issue {item.issue}</option>}
                                                                    {item.issue_type === "special" && <option key={item.uuid} value={item.uuid}>{item.title}</option>}

                                                                </>
                                                            ))}
                                                        </FormSelect>
                                                    </div>
                                                </div>
                                                <div className="col-span-3 intro-y lg:col-span--5">
                                                    <div className="flex items-center" onClick={volumeIssueList}>
                                                        <span className="bg-amber-400 p-1 rounded cursor-pointer">
                                                            <Lucide icon="RefreshCw" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {errors.volume_issue_uuid && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.volume_issue_uuid.message === "string" &&
                                                        errors.volume_issue_uuid.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Article Type */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Article Type &nbsp;&nbsp;
                                                {/* <Link to="/article-types-add">
                                                <span style={{color:"#0d65ff", fontSize:10, cursor: "pointer"}}> + Article Type &gt;&gt;</span>
                                                </Link> */}
                                                <a href="/article-types-add" target="_blank" rel="noopener noreferrer">
                                                    <span style={{ color: "#0d65ff", fontSize: 10, cursor: "pointer" }}>
                                                        + Article Type &gt;&gt;
                                                    </span>
                                                </a>
                                                <div className="flex items-center" onClick={articleTypeList}>
                                                    <span className="bg-amber-400 p-1 rounded cursor-pointer">
                                                        <Lucide icon="RefreshCw" />
                                                    </span>
                                                </div>
                                            </FormLabel>
                                            <FormSelect
                                                {...register("article_type_uuid")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.article_type_uuid,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    setValue("article_type_uuid", event.target.value);

                                                }}
                                            // onClick={(event)=>alert("ok")}
                                            >
                                                <option>Select Article Type</option>
                                                {articleTypeData.map((item) => (
                                                    <option key={item.uuid} value={item.uuid}>{item.name}</option>
                                                ))}
                                            </FormSelect>

                                            {errors.article_type_uuid && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.article_type_uuid.message === "string" &&
                                                        errors.article_type_uuid.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Article Access Type */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Article Access Type

                                            </FormLabel>
                                            <FormSelect
                                                {...register("article_access_types")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.article_access_types,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    setValue("article_access_types", event.target.value);

                                                }}
                                            >
                                                <option>Select Article Access Type</option>
                                                <option key="open access" value="open access">Open Access</option>
                                                <option key="subscription" value="subscription">Subscription</option>
                                            </FormSelect>

                                            {errors.article_access_types && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.article_access_types.message === "string" &&
                                                        errors.article_access_types.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Month */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Month

                                            </FormLabel>
                                            <FormSelect
                                                {...register("month")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.month,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    setValue("month", event.target.value);

                                                }}
                                            >
                                                <option>Select Month</option>
                                                {months.map((item) => (
                                                    <option key={item.key} value={item.key}>{item.value}</option>
                                                ))}
                                            </FormSelect>

                                            {errors.month && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.month.message === "string" &&
                                                        errors.month.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** years */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Years

                                            </FormLabel>
                                            <FormSelect
                                                {...register("year")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.year,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    setValue("year", event.target.value);

                                                }}
                                            >
                                                <option>Select Years</option>
                                                {years.map((item) => (
                                                    <option key={item.key} value={item.key}>{item.value}</option>
                                                ))}
                                            </FormSelect>

                                            {errors.year && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.year.message === "string" &&
                                                        errors.year.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Journal Short Name */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Enter Journal Short Name
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_short_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_short_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_short_name,
                                                })}
                                                placeholder="Enter Journal Short Name"
                                            />
                                            {errors.journal_short_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_short_name.message === "string" &&
                                                        errors.journal_short_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Article Title  */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Article Title <span className="text-danger">*</span>

                                            </FormLabel>

                                            <FormTextarea
                                                {...register("article_title")}
                                                id="first_name"
                                                name="article_title"
                                                onChange={slugGenerate}
                                                className={clsx({
                                                    "border-danger": errors.article_title,
                                                })}
                                                placeholder="Enter Article Title"

                                            />

                                            {errors.article_title && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.article_title.message === "string" &&
                                                        errors.article_title.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-span-12">
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form lg:col-span-6">
                                                <FormLabel
                                                    htmlFor="validation-form-1"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Slug &nbsp;<small>(Auto generate)</small>

                                                </FormLabel>
                                                <FormInput
                                                    {...register("slug")}
                                                    id="validation-form-2"
                                                    type="text"
                                                    name="slug"
                                                    className={clsx({
                                                        "border-danger": errors.slug,
                                                    })}
                                                    placeholder="Enter Slug"
                                                />


                                                {errors.slug && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.slug.message === "string" &&
                                                            errors.slug.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    {/* Keyword */}
                                    <div className="col-span-12 intro-y lg:col-span-12">
                        
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Enter Keywords&nbsp;&nbsp;
                                                <span>(Note : keyword should be separated with commas)</span>
                                            </FormLabel>
                                            {/* <FormTextarea
                                                {...register("keyword")}
                                                id="first_name"
                                                name="keyword"
                                                className={clsx({
                                                    "border-danger": errors.keyword,
                                                })}
                                                placeholder="Enter Keywords"
                                            /> */}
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

                                                editor={ClassicExtended}
                                                data={keywordData}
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
                                                onChange={(event: any, editor: any) => {
                                                    const data = editor.getData();
                                                    setKeywordData(data);
                                                    setValue("keyword", data)
                                                }}

                                            />
                                            {errors.keyword && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.keyword.message === "string" &&
                                                        errors.keyword.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Realted Journal */}
                                    <div className="col-span-12 intro-y lg:col-span-12">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Related Journal Highlight
                                            </FormLabel>
                                            <div>
                                                {journalHightLightData.map((journal) => (
                                                    <div key={journal.uuid} className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id={`journal-${journal.uuid}`}
                                                            {...register("related_journal_highlights")}
                                                            value={journal.uuid}
                                                            onChange={handleCheckboxChange}
                                                            className="mr-2 mt-2"
                                                        />
                                                        <label htmlFor={`journal-${journal.uuid}`}>{journal.highlight_name}</label>
                                                    </div>
                                                ))}
                                            </div>
                                            {errors.related_journal_highlights && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.related_journal_highlights.message === "string" &&
                                                        errors.related_journal_highlights.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Author Names */}
                                    <div className="col-span-12 intro-y lg:col-span-12">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Author Names
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("author_name")}
                                                id="first_name"
                                                name="author_name"
                                                className={clsx({
                                                    "border-danger": errors.author_name,
                                                })}
                                                placeholder="Enter Keywords"
                                            />
                                            {errors.author_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.author_name.message === "string" &&
                                                        errors.author_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Abastract Data */}
                                    <div className="col-span-12 mt-5">
                                        <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                                            Abstract Data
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

                                                editor={ClassicExtended}
                                                data={abstractData}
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
                                                onChange={(event: any, editor: any) => {
                                                    const data = editor.getData();
                                                    setAbstractData(data);
                                                    setValue("abstract", data)
                                                }}

                                            />
                                            {errors.abstract && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.abstract.message === "string" &&
                                                        errors.abstract.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** start page number */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Start Page Number

                                            </FormLabel>
                                            <FormInput
                                                {...register("start_page_number")}
                                                id="first_name"
                                                type="number"
                                                name="start_page_number"
                                                className={clsx({
                                                    "border-danger": errors.start_page_number,
                                                })}

                                            />

                                            {errors.start_page_number && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.start_page_number.message === "string" &&
                                                        errors.start_page_number.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** End page number */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                End Page Number

                                            </FormLabel>
                                            <FormInput
                                                {...register("end_page_number")}
                                                id="first_name"
                                                type="number"
                                                name="end_page_number"
                                                className={clsx({
                                                    "border-danger": errors.end_page_number,
                                                })}

                                            />

                                            {errors.end_page_number && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.end_page_number.message === "string" &&
                                                        errors.end_page_number.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/** Received Date */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Received Date

                                            </FormLabel>
                                            <FormInput
                                                {...register("received_date")}
                                                id="first_name"
                                                type="date"
                                                name="received_date"
                                                className={clsx({
                                                    "border-danger": errors.received_date,
                                                })}

                                            />

                                            {errors.received_date && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.received_date.message === "string" &&
                                                        errors.received_date.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Manuscript number */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Manuscript Number

                                            </FormLabel>
                                            <FormInput
                                                {...register("manuscript_number")}
                                                id="first_name"
                                                type="text"
                                                name="manuscript_number"
                                                className={clsx({
                                                    "border-danger": errors.manuscript_number,
                                                })}

                                            />

                                            {errors.manuscript_number && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.manuscript_number.message === "string" &&
                                                        errors.manuscript_number.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/** Editor Assigned */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Editor Assigned
                                            </FormLabel>
                                            <FormInput
                                                {...register("editor_assigned")}
                                                id="first_name"
                                                type="date"
                                                name="editor_assigned"
                                                className={clsx({
                                                    "border-danger": errors.editor_assigned,
                                                })}

                                            />
                                            {errors.editor_assigned && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.editor_assigned.message === "string" &&
                                                        errors.editor_assigned.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** PreQC No */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                PreQC No

                                            </FormLabel>
                                            <FormInput
                                                {...register("pre_qc_number")}
                                                id="first_name"
                                                type="text"
                                                name="pre_qc_number"
                                                className={clsx({
                                                    "border-danger": errors.pre_qc_number,
                                                })}

                                            />

                                            {errors.pre_qc_number && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.pre_qc_number.message === "string" &&
                                                        errors.pre_qc_number.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/** Reviewed Date */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Reviewed Date

                                            </FormLabel>
                                            <FormInput
                                                {...register("reviewed_date")}
                                                id="first_name"
                                                type="date"
                                                name="reviewed_date"
                                                className={clsx({
                                                    "border-danger": errors.reviewed_date,
                                                })}

                                            />

                                            {errors.reviewed_date && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.reviewed_date.message === "string" &&
                                                        errors.reviewed_date.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** QC No. */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                QC No

                                            </FormLabel>
                                            <FormInput
                                                {...register("qc_number")}
                                                id="first_name"
                                                type="text"
                                                name="qc_number"
                                                className={clsx({
                                                    "border-danger": errors.qc_number,
                                                })}

                                            />

                                            {errors.qc_number && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.qc_number.message === "string" &&
                                                        errors.qc_number.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/** Revised Date */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Revised Date

                                            </FormLabel>
                                            <FormInput
                                                {...register("revised_date")}
                                                id="first_name"
                                                type="date"
                                                name="revised_date"
                                                className={clsx({
                                                    "border-danger": errors.revised_date,
                                                })}

                                            />

                                            {errors.revised_date && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.revised_date.message === "string" &&
                                                        errors.revised_date.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Revised Manuscript No */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Revised Manuscript No

                                            </FormLabel>
                                            <FormInput
                                                {...register("revised_manuscript_number")}
                                                id="first_name"
                                                type="text"
                                                name="revised_manuscript_number"
                                                className={clsx({
                                                    "border-danger": errors.revised_manuscript_number,
                                                })}

                                            />

                                            {errors.revised_manuscript_number && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.revised_manuscript_number.message === "string" &&
                                                        errors.revised_manuscript_number.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/** Accepted Date */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Accepted Date
                                            </FormLabel>
                                            <FormInput
                                                {...register("accepted_date")}
                                                id="first_name"
                                                type="date"
                                                name="accepted_date"
                                                className={clsx({
                                                    "border-danger": errors.accepted_date,
                                                })}
                                            />
                                            {errors.accepted_date && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.accepted_date.message === "string" &&
                                                        errors.accepted_date.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Published Date */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Published Date

                                            </FormLabel>
                                            <FormInput
                                                {...register("published_date")}
                                                id="first_name"
                                                type="date"
                                                name="published_date"
                                                className={clsx({
                                                    "border-danger": errors.published_date,
                                                })}

                                            />

                                            {errors.published_date && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.published_date.message === "string" &&
                                                        errors.published_date.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Article Citation*/}
                                    <div className="col-span-12 intro-y lg:col-span-12">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Enter Article Citation
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("article_citation")}
                                                id="first_name"
                                                name="article_citation"
                                                className={clsx({
                                                    "border-danger": errors.article_citation,
                                                })}

                                            />
                                            {errors.article_citation && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.article_citation.message === "string" &&
                                                        errors.article_citation.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Article Copyright*/}
                                    <div className="col-span-12 intro-y lg:col-span-12">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Enter Article Copyright
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("article_copyright")}
                                                id="first_name"
                                                name="article_copyright"
                                                className={clsx({
                                                    "border-danger": errors.article_copyright,
                                                })}

                                            />
                                            {errors.article_copyright && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.article_copyright.message === "string" &&
                                                        errors.article_copyright.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Sources of Funding*/}
                                    <div className="col-span-12 intro-y lg:col-span-12">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Enter Sources of Funding
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("sources_of_funding")}
                                                id="first_name"
                                                name="sources_of_funding"
                                                className={clsx({
                                                    "border-danger": errors.sources_of_funding,
                                                })}

                                            />
                                            {errors.sources_of_funding && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.sources_of_funding.message === "string" &&
                                                        errors.sources_of_funding.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Competing Interests */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Competing Interests

                                            </FormLabel>
                                            <FormSelect
                                                {...register("competing_interests")}
                                                className="w-full mt-3 !box sm:mt-0"
                                                // defaultValue={journalClassificationEditData.is_active ? "true" : "false"} 
                                                onChange={(event) => { setValue("competing_interests", event.target.value) }}
                                            >
                                                <option>select</option>
                                                <option value="yes">yes</option>
                                                <option value="no">No</option>
                                            </FormSelect>
                                            {/* {errors.competing_interests && (
                                            <div className="mt-2 text-danger">
                                                {typeof errors.competing_interests.message === "string" &&
                                                errors.competing_interests.message}
                                            </div>
                                            )} */}


                                        </div>
                                    </div>
                                    {/** Supplimentory file */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Supplimentory file
                                            </FormLabel>
                                            <FormInput
                                                {...register("supplimentory_file")}
                                                id="first_name"
                                                type="text"
                                                name="supplimentory_file"
                                                className={clsx({
                                                    "border-danger": errors.supplimentory_file,
                                                })}
                                                placeholder="Enter Supplimentory file"
                                            />

                                            {errors.supplimentory_file && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.supplimentory_file.message === "string" &&
                                                        errors.supplimentory_file.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Article Old Id */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Article Old Id
                                            </FormLabel>
                                            <FormInput
                                                {...register("article_old_id")}
                                                id="first_name"
                                                type="text"
                                                name="article_old_id"
                                                className={clsx({
                                                    "border-danger": errors.article_old_id,
                                                })}
                                                placeholder="Enter Article Old Id"
                                            />

                                            {errors.article_old_id && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.article_old_id.message === "string" &&
                                                        errors.article_old_id.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Old PDF File */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Old PDF Name
                                            </FormLabel>
                                            <FormInput
                                                {...register("old_pdf_name")}
                                                id="first_name"
                                                type="text"
                                                name="old_pdf_name"
                                                className={clsx({
                                                    "border-danger": errors.old_pdf_name,
                                                })}
                                                placeholder="Enter Article Old Id"
                                            />

                                            {errors.old_pdf_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.old_pdf_name.message === "string" &&
                                                        errors.old_pdf_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Browse Image */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Browse Image
                                            </FormLabel>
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