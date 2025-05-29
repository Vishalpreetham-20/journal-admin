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
import { Link, useNavigate } from "react-router-dom";
import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import TomSelect from "@/components/Base/TomSelect";
import { useState, useEffect } from "react";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";
import "@/styles/custom.css";
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css'
import './style.css'

interface JournalClassificationDataInterface {
    _id: string,
    name: string,
    uuid: string
}
interface FormData {
    journal_classificavation_uuid?: string;
    journal_slug: string;
    journal_name: string;
    // issn: string;
    // whatsapp_number: string;
    // logo: string;
    // is_open_access : any;
}

function Main() {
    const navigate = useNavigate();
    const [journalClassificationData, setJournalClassificationData] = useState<JournalClassificationDataInterface[]>([]);
    const [phone, setPhone] = useState("")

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
        setValue('journal_slug', slug);
    }
    // const validatePhoneNumber = (value: string | undefined) => {
    //     const numberOnly = value?.replace(/^\+\d+\s*/, ''); 
    //     return numberOnly?.length === 10 ? true : 'Phone number must be exactly 10 digits';
    //   };

    useEffect(() => {
        const journalList = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journaldropdownList`, {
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
                setJournalClassificationData(data?.data);
            } catch (error: any) {
                toastFailed(error.message);
            }
        }
        journalList();
    }, [])



    const schema = yup
        .object({
            journal_classification_uuid: yup.string().required('Journal Classification is required'),
            journal_name: yup.string().required('Journal name is required'),
            issn: yup.string().notRequired(),
            journal_slug: yup.string().required('journal slug is required'),
            // whatsapp_number: yup.string().required('Wahtsapp number is required').matches(/^[0-9]{10}$/, 'Wahtsapp number must be exactly 10 digits'),
            whatsapp_number: yup.string().notRequired().test('not-only-plus', 'WhatsApp number cannot be just a "+"', (value) => {
                if (!value) return true; // Skip if empty
                return value !== '+'; // Prevent submission of just "+"
            })
                .test('not-only-country-code', 'WhatsApp number must include a valid phone number', (value) => {
                    if (!value) return true; // Skip if empty
                    const digits = value.replace(/\D/g, ''); // Strip non-digits
                    const countryCodeMatch = value.match(/^\+\d{1,3}/); // Match country code
                    const countryCodeLength = countryCodeMatch ? countryCodeMatch[0].length - 1 : 0; // Exclude the "+"
                    const phoneDigits = digits.slice(countryCodeLength); // Get digits after country code
                    return phoneDigits.length >= 1; // Ensure there's at least one digit after country code
                }),



            // .matches(/^\d{10}$/, 'WhatsApp number must be exactly 10 digits'),
            logo: yup.string().notRequired(),
            is_open_access: yup.string().notRequired(),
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

    const onSubmit = async (payload: FormData) => {
        const result = await trigger();
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journalAdd`, {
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
            setValue('logo', data?.data?.image?.filename)
            toastSuccess(data?.message);

        } catch (error: any) {
            toastFailed(error.message);
        }
    }
    function runAfterImageDelete(file: FileUploaderProps) {
        console.log({ onDele: file });
        setValue('logo', '')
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
                            Journals Add
                        </h2>
                        <Link to="/journals">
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
                                    {/** Journal classification */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Journal Classification<span className="text-danger">*</span>

                                            </FormLabel>
                                            <FormSelect
                                                {...register("journal_classification_uuid")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.journal_classification_uuid,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    setValue("journal_classification_uuid", event.target.value);

                                                }}
                                            >
                                                <option>Select Journal Classification</option>
                                                {journalClassificationData.map((item) => (
                                                    <option key={item.uuid} value={item.uuid}>{item.name}</option>
                                                ))}
                                            </FormSelect>

                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_classification_uuid.message === "string" &&
                                                        errors.journal_classification_uuid.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Journal Name */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Journal Name<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                onChange={slugGenerate}
                                                placeholder="Enter Journal Name"
                                            />
                                            {errors.journal_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_name.message === "string" &&
                                                        errors.journal_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-span-12 ">
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form lg:col-span-6">
                                                <FormLabel
                                                    htmlFor="validation-form-1"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Slug<span className="text-danger">*</span>&nbsp;<small>(Auto generate)</small>

                                                </FormLabel>
                                                <FormInput
                                                    {...register("journal_slug")}
                                                    id="validation-form-2"
                                                    type="text"
                                                    name="journal_slug"
                                                    className={clsx({
                                                        "border-danger": errors.journal_slug,
                                                    })}
                                                    placeholder="Enter Slug"
                                                />


                                                {errors.journal_slug && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.journal_slug.message === "string" &&
                                                            errors.journal_slug.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    {/* Journal Logo */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <h1>Upload Journal Logo here</h1>
                                            <ImageUploader
                                                onFileAdded={(img) => getImageFileObject(img)}
                                                onFileRemoved={(img) => runAfterImageDelete(img)}
                                            />
                                            {errors.logo && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.logo.message === "string" &&
                                                        errors.logo.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* ISSN */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                ISSN
                                            </FormLabel>
                                            <FormInput
                                                {...register("issn")}
                                                id="last_name"
                                                type="text"
                                                name="issn"
                                                className={clsx({
                                                    "border-danger": errors.issn,
                                                })}
                                                placeholder="Enter ISSN Number"
                                            />
                                            {errors.issn && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.issn.message === "string" &&
                                                        errors.issn.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Wahtsapp */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="mobile"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Whatsapp Number
                                            </FormLabel>
                                            {/* <FormInput
                                                {...register("whatsapp_number")}
                                                id="mobile"
                                                type="text"
                                                name="whatsapp_number"
                                                className={clsx({
                                                    "border-danger": errors.whatsapp_number,
                                                })}
                                                placeholder="+91- XXXXXXXXXX"
                                            /> */}

                                            <PhoneInput
                                                {...register("whatsapp_number")}
                                                international
                                                // defaultCountry="US"
                                                value={phone}
                                                className={clsx(
                                                    "w-full p-2 border rounded-lg focus:outline-none focus:ring-2",
                                                    {
                                                        "border-red-500": errors.whatsapp_number,
                                                        "border-gray-300": !errors.whatsapp_number
                                                    }
                                                )}
                                                // onChange={handlePhoneChange}
                                                onChange={(value?: string | undefined) => {
                                                    const digits = value?.replace(/\D/g, '') || '';
                                                    setPhone(value || ''); // Update state with full value (including country code)
                                                    setValue("whatsapp_number", value || '', { shouldValidate: true }); // Update form value
                                                }}

                                            />

                                            {errors.whatsapp_number && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.whatsapp_number.message === "string" &&
                                                        errors.whatsapp_number.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Is Open For Access */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="is_active"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Is Open For Access
                                            </FormLabel>

                                            <FormSelect
                                                {...register("is_open_access")}
                                                className="w-full mt-3 !box sm:mt-0"
                                                // defaultValue={journalClassificationEditData.is_active ? "true" : "false"} 
                                                onChange={(event) => { setValue("is_open_access", event.target.value) }}
                                            >
                                                <option>select</option>
                                                <option value="true">yes</option>
                                                <option value="false">No</option>
                                            </FormSelect>
                                            {errors.is_open_access && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.is_open_access.message === "string" &&
                                                        errors.is_open_access.message}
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