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
 
   interface JournalDataInterface{
    _id : string,
    journal_name : string,
    uuid : string
   }
  interface FormData {
    journal_uuid?: string;
    published_year: string;
    count : string;
    is_active : string
  }

  interface FormEditData {
    uuid : string;
    journal_uuid: string;
    published_year: string;
    count : string;
    is_active : string
  }
  
  function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
    const yearwisePublishedEditData: FormEditData = location.state;

    useEffect(()=>{
        const journalList = async()=>{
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
          } catch (error:any) {
            toastFailed(error.message);
          }
        }
        journalList();
      },[])



    const schema = yup
        .object({
            journal_uuid: yup.string().required('Journal  is required'),
            published_year: yup.string().required('Published year  is required'),
            count : yup.string().required("count is required."),
            is_active : yup.string().required("Status is required.")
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
            journal_uuid: yearwisePublishedEditData.journal_uuid,
            published_year : yearwisePublishedEditData.published_year,
            count : yearwisePublishedEditData.count,
            is_active: yearwisePublishedEditData.is_active,
          },
    });
  
    const onSubmit = async (payload: FormData) => {
        const result = await trigger();
        if (result) {
            try{
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE_URL}/admin/yearwisepublishedarticlecountupdate/${yearwisePublishedEditData.uuid}`, {
                method: 'PUT',
                body: JSON.stringify(payload),
                headers: {
                  'Content-Type': 'application/json',
                  'authorization' : `Bearer ${accessToken}`
                }
              });
              if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(JSON.parse(errorMessage).message);
              }
              const data = await response.json();
              toastSuccess(data?.message)
              navigate("/year-wise-published-articles")
            } catch (error:any) {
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
                            Year wise Published Article Add 
                        </h2>
                        <Link to="/year-wise-published-articles">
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
                                                onChange={(event)=>{
                                                setValue("journal_uuid", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Journal Classification</option>
                                                {journalData.map((item) => (
                                                <option key={item.uuid} 
                                                value={item.uuid}
                                                selected={(item.uuid === yearwisePublishedEditData.journal_uuid)}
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
                                    {/* Published Year */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Published Year <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormSelect
                                                {...register("published_year")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.published_year,
                                                    })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event)=>{
                                                setValue("published_year", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Published Year</option>
                                                {Array.from({ length: 51 }, (_, i) => (
                                                    <option key={i+2000} 
                                                    value={i+2000}
                                                    selected={(i+2000).toString() === yearwisePublishedEditData.published_year}
                                                    >
                                                        {i+2000}
                                                    </option>
                                                ))}
                                            </FormSelect>
                                            
                                            {errors.published_year && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.published_year.message === "string" &&
                                                    errors.published_year.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Count */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Count  <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("count")}
                                                id="validation-form-2"
                                                type="number"
                                                name="count"
                                                className={clsx({
                                                "border-danger": errors.count,
                                                })}
                                                placeholder="Enter count"
                                            />
                                                            
                                            {errors.count && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.count.message === "string" &&
                                                    errors.count.message}
                                                </div>
                                            )}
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
                                            defaultValue={yearwisePublishedEditData.is_active ? "true" : "false"} 
                                            onChange={(event)=>{setValue("is_active", event.target.value)}}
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