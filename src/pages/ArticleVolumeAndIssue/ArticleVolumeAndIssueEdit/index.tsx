import {
    PreviewComponent,
    Preview,
} from "@/components/Base/PreviewComponent";
import {
    FormLabel,
    FormInput,
    FormSelect,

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
import { useState, useEffect } from "react";
import "@/styles/custom.css";

interface JournalDataInterface {
    _id: string,
    journal_name: string,
    uuid: string,
    title: string,
}
interface FormData {
    journal_uuid?: string;
    issue_type: string;
    volume?: string;
    issue?: string;
    is_active: string;
    title?: string;
}
interface FormEditData {
    uuid: string;
    journal_uuid: string;
    issue_type: string;
    volume: string;
    issue: string;
    is_active: string;
    title: string;
}

function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
    const [selectedIssueType, setSelectedIssueType] = useState<string>(
        location.state?.issue_type || ''
    );
    const articleVolumeIssueEditData: FormEditData = location.state;
    const issueType = [
        {
            label: "Regular issue",
            value: "regular"
        },
        {
            label: "Special issue",
            value: "special"
        }
    ]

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



    // const schema = yup
    //     .object({
    //         journal_uuid: yup.string().required('Journal  is required'),
    //         issue_type: yup.string().required('Issue type  is required'),
    //         volume: yup.string().when('issue_type', {
    //             is: 'special',
    //             then: (schema) => schema.notRequired(),
    //             otherwise: (schema) => schema.required('Volume is required').matches(/^\d+$/, 'Volume must be a number'),
    //         }),
    //         issue: yup.string().when('issue_type', {
    //             is: 'special',
    //             then: (schema) => schema.notRequired(),
    //             otherwise: (schema) => schema.required('Issue is required').matches(/^\d+$/, 'Issue must be a number'),
    //         }),
    //         is_active: yup.string().required('Status is required'),
    //         title: yup.string().required('title is required')
    //     })
    //     .required();

    const schema = yup
        .object({
            journal_uuid: yup.string().required('Journal is required'),
            issue_type: yup.string().required('Issue type is required'),
            volume: yup.string().when('issue_type', {
                is: 'special',
                then: (schema) => schema.notRequired(),
                otherwise: (schema) => schema.required('Volume is required'),
            }),
            issue: yup.string().when('issue_type', {
                is: 'special',
                then: (schema) => schema.notRequired(),
                otherwise: (schema) => schema.required('Issue is required'),
            }),
            is_active: yup.string().required('Status is required'),
            title: yup.string().when('issue_type', {
                is: 'special',
                then: (schema) => schema.required('Title is required'),
                otherwise: (schema) => schema.notRequired(),
            }),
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
            journal_uuid: articleVolumeIssueEditData.journal_uuid,
            issue_type: articleVolumeIssueEditData.issue_type,
            issue: articleVolumeIssueEditData.issue,
            volume: articleVolumeIssueEditData.volume,
            is_active: articleVolumeIssueEditData.is_active,
            title: articleVolumeIssueEditData.title

        }
    });

    // const onSubmit = async (payload: FormData) => {
    //     const result = await trigger();
    //     if (result) {
    //         try {
    //             const accessToken = localStorage.getItem('accessToken');
    //             const response = await fetch(`${API_BASE_URL}/admin/articleVolumeAndissueUpdate/${articleVolumeIssueEditData.uuid}`, {
    //                 method: 'PUT',
    //                 body: JSON.stringify(payload),
    //                 headers: {
    //                     'Content-Type': 'application/json',
    //                     'authorization': `Bearer ${accessToken}`
    //                 }
    //             });
    //             if (!response.ok) {
    //                 const errorMessage = await response.text();
    //                 throw new Error(JSON.parse(errorMessage).message);
    //             }
    //             const data = await response.json();
    //             toastSuccess(data?.message)
    //             navigate("/articles-volume-and-issue")
    //         } catch (error: any) {
    //             toastFailed(error.message)
    //         }
    //     }
    // };

    const onSubmit = async (payload: FormData) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const cleanedPayload = {
                    journal_uuid: payload.journal_uuid,
                    issue_type: payload.issue_type,
                    title: payload.title,
                    is_active: payload.is_active,
                    ...(payload.issue_type === 'regular' && {
                        volume: payload.volume,
                        issue: payload.issue,
                    }),
                };
                const response = await fetch(
                    `${API_BASE_URL}/admin/articleVolumeAndissueUpdate/${articleVolumeIssueEditData.uuid}`,
                    {
                        method: 'PUT',
                        body: JSON.stringify(cleanedPayload),
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${accessToken}`,
                        },
                    }
                );
                if (!response.ok) {
                    try {
                        const errorMessage = await response.text();
                        throw new Error(JSON.parse(errorMessage).message || 'Failed to update form');
                    } catch {
                        throw new Error('Invalid error response from server');
                    }
                }
                const data = await response.json();
                toastSuccess(data?.message);
                navigate("/articles-volume-and-issue");
            } catch (error: any) {
                toastFailed(error.message);
            }
        }
    };
    useEffect(() => {
        setSelectedIssueType(articleVolumeIssueEditData.issue_type);
    }, [articleVolumeIssueEditData.issue_type]);


    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                            Article Volume & Issue Add
                        </h2>
                        <Link to="/articles-volume-and-issue">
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
                                                <option>Select Journal </option>
                                                {journalData.map((item) => (
                                                    <option key={item.uuid}
                                                        value={item.uuid}
                                                        selected={(item.uuid === articleVolumeIssueEditData.journal_uuid)}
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
                                    {/* Issue Type */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="issue_type"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Select Issue Type <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormSelect
                                                {...register("issue_type")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "mt-2 mr-2": true,
                                                    "border-danger": errors.issue_type,
                                                })}
                                                aria-label="Issue type selection"
                                                id="issue_type"
                                                onChange={(event) => {
                                                    setValue("issue_type", event.target.value);
                                                    setSelectedIssueType(event.target.value);
                                                    // if (event.target.value === 'special') {
                                                    //     setValue("volume", undefined);
                                                    //     setValue("issue", undefined);
                                                    // }
                                                }}
                                            >
                                                <option value="">Select Issue Type</option>
                                                {issueType.map((item) => (
                                                    <option selected={item.value === articleVolumeIssueEditData.issue_type} key={item.value} value={item.value}>
                                                        {item.label}
                                                    </option>
                                                ))}
                                            </FormSelect>
                                            {errors.issue_type && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.issue_type.message === "string" &&
                                                        errors.issue_type.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Volume - Conditionally Rendered */}
                                    {selectedIssueType === 'regular' && (
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="volume"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Select Volume <span className="text-danger">*</span>
                                                </FormLabel>
                                                <FormSelect
                                                    {...register("volume")}
                                                    formSelectSize="sm"
                                                    className={clsx({
                                                        "mt-2 mr-2": true,
                                                        "border-danger": errors.volume,
                                                    })}
                                                    aria-label="Volume selection"
                                                    id="validation-form-1"
                                                    onChange={(event) => {
                                                        setValue("volume", event.target.value);

                                                    }}
                                                >

                                                    <option>** Select Volume **</option>
                                                    {Array.from({ length: 50 }, (_, i) => (
                                                        <option key={i + 1}
                                                            value={i + 1}
                                                            selected={(i + 1).toString() === articleVolumeIssueEditData.volume}
                                                        >
                                                            {i + 1}
                                                        </option>
                                                    ))}
                                                </FormSelect>
                                                {errors.volume && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.volume.message === "string" &&
                                                            errors.volume.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {/* Issue - Conditionally Rendered */}
                                    {selectedIssueType === 'regular' && (
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="issue"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Select Issue <span className="text-danger">*</span>
                                                </FormLabel>
                                                <FormSelect
                                                    {...register("issue")}
                                                    formSelectSize="sm"
                                                    className={clsx({
                                                        "mt-2 mr-2": true,
                                                        "border-danger": errors.issue,
                                                    })}
                                                    aria-label=".form-select-lg example"
                                                    id="validation-form-1"
                                                    onChange={(event) => {
                                                        setValue("issue", event.target.value);
                                                    }}
                                                >

                                                    <option>** Select Issue **</option>
                                                    {Array.from({ length: 50 }, (_, i) => (
                                                        <option
                                                            key={i + 1}
                                                            value={i + 1}
                                                            selected={(i + 1).toString() === articleVolumeIssueEditData.issue}
                                                        >
                                                            {i + 1}
                                                        </option>
                                                    ))}
                                                </FormSelect>
                                                {errors.issue && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.issue.message === "string" &&
                                                            errors.issue.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {/* Title */}
                                    {selectedIssueType === 'special' && (
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="title"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Special Title
                                                </FormLabel>
                                                <FormInput
                                                    {...register("title")}
                                                    id="title"
                                                    type="text"
                                                    name="title"
                                                    className={clsx({
                                                        "border-danger": errors.title,
                                                    })}
                                                    placeholder="Enter Special Title"
                                                />
                                                {errors.title && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.title.message === "string" &&
                                                            errors.title.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {/* Is Active */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="is_active"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Status <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormSelect
                                                {...register("is_active")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "mt-2 mr-2": true,
                                                    "border-danger": errors.is_active,
                                                })}
                                                defaultValue={articleVolumeIssueEditData.is_active ? "true" : "false"}
                                                onChange={(event) => { setValue("is_active", event.target.value) }}
                                            >
                                                <option value="">Change Status</option>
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
                                    <div className="grid grid-cols-12 gap-6 mt-5">
                                        <div className="col-span-12 intro-y lg:col-span-6"></div>
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <Button variant="primary" type="submit" className="mt-5">
                                                Submit
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                            {/* END: Validation Form */}
                        </Preview>
                    </div>
                </>
            </PreviewComponent >
            {/* END: Form Validation */}
        </>
    );
}

export default Main;