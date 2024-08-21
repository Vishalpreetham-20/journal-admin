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
  import { useState, useEffect } from "react";
  import { CKEditor } from '@ckeditor/ckeditor5-react';
  import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
  import "@/styles/custom.css";
 
   interface JournalDataInterface{
    _id : string,
    journal_name : string,
    uuid : string
   }
  interface FormData {
    journal_classificavation_uuid?: string;
    journal_name: string;
    issn: string;
    whatsapp_number: string;
    logo: string;
    is_open_access : any;
  }
  
  function Main() {
    const navigate = useNavigate();
    const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
    const [phone, setPhone] = useState("");
    const [abstractData, setAbstractData] = useState<string>('');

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
            journal_classification_uuid: yup.string().required('Journal Classification is required'),
            journal_name: yup.string().required('Journal name is required'),
            issn: yup.string().required('ISSN is required'),
            // whatsapp_number: yup.string().required('Wahtsapp number is required').matches(/^[0-9]{10}$/, 'Wahtsapp number must be exactly 10 digits'),
            whatsapp_number: yup.string().required('WhatsApp number is required'),
            // .matches(/^\d{10}$/, 'WhatsApp number must be exactly 10 digits'),
            logo: yup.string().required('Logo is required'),
            is_open_access : yup.string().required('IS open Access is required'),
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
            try{
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE_URL}/admin/journalAdd`, {
                method: 'POST',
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
              navigate("/journals")
            } catch (error:any) {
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
          setValue('logo',data?.data?.image?.filename)
          toastSuccess(data?.message);
      
        } catch (error: any) {
          toastFailed(error.message);
        }
      }
    function runAfterImageDelete(file: FileUploaderProps) {
        console.log({ onDele: file });
        setValue('logo','')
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
                                                {...register("journal_classification_uuid")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.journal_classification_uuid,
                                                    })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event)=>{
                                                setValue("journal_classification_uuid", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Journal Classification</option>
                                                {journalData.map((item) => (
                                                <option key={item.uuid} value={item.uuid}>{item.journal_name}</option>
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
                                     {/** Volume & Issue */}
                                     <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Select Volume & Issue <span className="text-danger">*</span>&nbsp;&nbsp;
                                                <Link to="/articles-volume-and-issue-add">
                                                 <span style={{color:"#0d65ff", fontSize:10,cursor: "pointer"}}> + ADD New Voume & issue (OR) Special issues Title &gt;&gt;</span>
                                                </Link>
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
                                                onChange={(event)=>{
                                                setValue("journal_classification_uuid", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Volume & Issue</option>
                                                {journalData.map((item) => (
                                                <option key={item.uuid} value={item.uuid}>{item.journal_name}</option>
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
                                    {/** Article Type */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Article Type <span className="text-danger">*</span>&nbsp;&nbsp;
                                                <Link to="/article-types-add">
                                                <span style={{color:"#0d65ff", fontSize:10, cursor: "pointer"}}> + Article Type &gt;&gt;</span>
                                                </Link>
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
                                                onChange={(event)=>{
                                                setValue("journal_classification_uuid", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Article Type</option>
                                                {journalData.map((item) => (
                                                <option key={item.uuid} value={item.uuid}>{item.journal_name}</option>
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
                                     {/** Article Access Type */}
                                     <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Article Access Type <span className="text-danger">*</span>
                                            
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
                                                onChange={(event)=>{
                                                setValue("journal_classification_uuid", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Article Access Type</option>
                                                <option key="open access" value="open access">Open Access</option>
                                                <option key="subscription" value="subscription">Subscription</option>
                                            </FormSelect>
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Month <span className="text-danger">*</span>
                                            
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
                                                onChange={(event)=>{
                                                setValue("journal_classification_uuid", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Month</option>
                                                {months.map((item) => (
                                                <option key={item.key} value={item.key}>{item.value}</option>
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
                                    {/** years */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Years <span className="text-danger">*</span>
                                            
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
                                                onChange={(event)=>{
                                                setValue("journal_classification_uuid", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Years</option>
                                                {years.map((item) => (
                                                <option key={item.key} value={item.key}>{item.value}</option>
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
                                    {/* Journal Short Name */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Enter Journal Short Name<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                placeholder="Enter Journal Short Name"
                                            />
                                            {errors.journal_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_name.message === "string" &&
                                                        errors.journal_name.message}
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
                                            <FormSelect
                                                {...register("journal_classification_uuid")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.journal_classification_uuid,
                                                    })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event)=>{
                                                setValue("journal_classification_uuid", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select  Article Title</option>
                                                {journalData.map((item) => (
                                                <option key={item.uuid} value={item.uuid}>{item.journal_name}</option>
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
                                     {/* Keyword */}
                                     <div className="col-span-12 intro-y lg:col-span-12">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="first_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Enter Keywords<span className="text-danger">*</span>&nbsp;&nbsp;
                                                <span>(Note : keyword should be separated with commas)</span>
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("journal_name")}
                                                id="first_name"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                placeholder="Enter Keywords"
                                            />
                                            {errors.journal_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_name.message === "string" &&
                                                        errors.journal_name.message}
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
                                                Related Journal<span className="text-danger">*</span>
                                            </FormLabel>
                                            <div>
                                                {journalData.map((journal) => (
                                                    <div key={journal.uuid} className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id={`journal-${journal.uuid}`}
                                                            value={journal.uuid}
                                                            onChange={()=>console.log("ok")}
                                                            className="mr-2 mt-2"
                                                        />
                                                        <label htmlFor={`journal-${journal.uuid}`}>{journal.journal_name}</label>
                                                    </div>
                                                ))}
                                            </div>
                                            {errors.journal_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_name.message === "string" &&
                                                        errors.journal_name.message}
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
                                                Author Names<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("journal_name")}
                                                id="first_name"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                placeholder="Enter Keywords"
                                            />
                                            {errors.journal_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_name.message === "string" &&
                                                        errors.journal_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Abastract Data */}
                                    <div className="col-span-12 mt-5">
                                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                                        Absctract Data<span className="text-danger">*</span>
                                    </FormLabel>
                                    <div className="editor-wrapper">
                                    <CKEditor
                                    
                                        editor={ClassicEditor}
                                        data={abstractData}
                                        onChange={(event: any, editor: any) => {
                                        const data = editor.getData();
                                        setAbstractData(data);
                                        // setValue("description", data)
                                        }}

                                    />
                                    {errors.journal_name && (
                                        <div className="mt-2 text-danger">
                                            {typeof errors.journal_name.message === "string" &&
                                                errors.journal_name.message}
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
                                                Start Page Number <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="number"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                End Page Number <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="number"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Received Date <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="date"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Manuscript Number <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Editor Assigned <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="date"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                PreQC No <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Reviewed Date <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="date"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                QC No <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Revised Date <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="date"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Revised Manuscript No <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Accepted Date <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="date"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Published Date <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="date"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                               
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                               Enter Article Citation<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("journal_name")}
                                                id="first_name"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                
                                            />
                                            {errors.journal_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_name.message === "string" &&
                                                        errors.journal_name.message}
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
                                               Enter Article Copyright<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("journal_name")}
                                                id="first_name"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                
                                            />
                                            {errors.journal_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_name.message === "string" &&
                                                        errors.journal_name.message}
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
                                               Enter Sources of Funding<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("journal_name")}
                                                id="first_name"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                
                                            />
                                            {errors.journal_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.journal_name.message === "string" &&
                                                        errors.journal_name.message}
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
                                                Competing Interests <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormSelect
                                            {...register("is_open_access")}
                                            className="w-full mt-3 !box sm:mt-0"
                                            // defaultValue={journalClassificationEditData.is_active ? "true" : "false"} 
                                            onChange={(event)=>{setValue("is_open_access", event.target.value)}}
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
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Supplimentory file */}
                                    <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Supplimentory file <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                placeholder="Enter Supplimentory file"
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Article Old Id <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                placeholder="Enter Article Old Id"
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Old PDF Name <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="text"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                                placeholder="Enter Article Old Id"
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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
                                                Browse Image <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("journal_name")}
                                                id="first_name"
                                                type="file"
                                                name="journal_name"
                                                className={clsx({
                                                    "border-danger": errors.journal_name,
                                                })}
                                            />
                                            
                                            {errors.journal_classification_uuid && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.journal_classification_uuid.message === "string" &&
                                                    errors.journal_classification_uuid.message}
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