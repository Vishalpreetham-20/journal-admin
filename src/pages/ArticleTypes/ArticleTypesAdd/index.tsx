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
import { Link, useNavigate } from "react-router-dom";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import { useState, useEffect } from "react";
import "@/styles/custom.css";
import TomSelect from "@/components/Base/TomSelect";


interface JournalDataInterface {
    _id: string,
    journal_name: string,
    uuid: string
}
interface FormData {
    journal_uuid?: (string | undefined)[];
    name: string;
}

function Main() {
    const navigate = useNavigate();
    const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);

    const [journalListdata, setJournalListData] = useState<string[]>([])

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



    useEffect(() => {
        setValue("journal_uuid", journalListdata)
    }, [journalListdata])

    const schema = yup
        .object({
            journal_uuid: yup.array().of(yup.string()).required('Journal is required'), // Updated schema
            name: yup.string().required('Article type is required')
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
                const filteredJournalUuids = payload.journal_uuid?.filter(
                    (uuid): uuid is string => !!uuid
                ) || [];

                const requestPayload = {
                    ...payload,
                    journal_uuid: filteredJournalUuids,
                };
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/articleTypeAdd`, {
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
                navigate("/article-types-list")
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
                            Article Type Add
                        </h2>
                        <Link to="/article-types-list">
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
                                            <TomSelect
                                                {...register("journal_uuid")}
                                                id="post-form-3"
                                                value={journalListdata}
                                                onChange={(selectedValues) =>
                                                    setJournalListData(
                                                        Array.isArray(selectedValues) ? selectedValues.map(String) : []
                                                    )
                                                }
                                                className="w-full"
                                                multiple
                                                options={{
                                                    create: false,
                                                    hideSelected: false,
                                                    placeholder: "Select Journal Classification",
                                                }}
                                            >
                                                {journalData.map((item) => (
                                                    <option key={item.uuid} value={item.uuid}>
                                                        {item.journal_name}
                                                    </option>
                                                ))}
                                            </TomSelect>



                                            {/* <FormSelect
                                                {...register("journal_uuid")}
                                                formSelectSize="sm"
                                                multiple 
                                            
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.journal_uuid,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    setValue("journal_uuid", Array.from(event.target.selectedOptions, option => option.value));
                                                }}
                                            >
                                                <option>Select Journal Classification</option>
                                                {journalData.map((item) => (
                                                    <option key={item.uuid} value={item.uuid}>{item.journal_name}</option>
                                                ))}
                                            </FormSelect> */}

                                            {errors.journal_uuid && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_uuid.message === "string" &&
                                                        errors.journal_uuid.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Article Type Name */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Enter Journal Short Name<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("name")}
                                                id="first_name"
                                                type="text"
                                                name="name"
                                                className={clsx({
                                                    "border-danger": errors.name,
                                                })}
                                                placeholder="Enter Journal Short Name"
                                            />
                                            {errors.name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.name.message === "string" &&
                                                        errors.name.message}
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