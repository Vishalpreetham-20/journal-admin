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
  import { useState, useEffect } from "react";
  import "@/styles/custom.css";
  import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
  import "react-image-upload/dist/index.css";
 
   interface JournalDataInterface{
    _id : string,
    journal_name : string,
    uuid : string
   }
  interface FormData {
    journal_uuid?: string;
    special_issue_advertisement_title: string;
    banner_type : string;
    conference_link : string;
    banner_image : string;
    is_active : string;
    end_date : string;
  }
  interface FormEditData{
    uuid : string;
    journal_uuid: string;
    special_issue_advertisement_title: string;
    banner_type : string;
    conference_link : string;
    banner_image : string;
    banner_image_url : string;
    end_date : string;
    is_active : string;
  }
  
  function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
    const advertisementBannerEditData: FormEditData = location.state;
   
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
            special_issue_advertisement_title: yup.string().required('Special Issue/Advertisement title  is required'),
            banner_type : yup.string().required("Banner type is required."),
            conference_link : yup.string().required("Conference Link is required."),
            banner_image : yup.string().required("Banner Image is required."),
            end_date : yup.string().required("End date is required."),
            is_active :  yup.string().required('Status  is required')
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
            journal_uuid: advertisementBannerEditData.journal_uuid,
            special_issue_advertisement_title : advertisementBannerEditData.special_issue_advertisement_title,
            banner_type : advertisementBannerEditData.banner_type,
            conference_link : advertisementBannerEditData.conference_link,
            end_date : advertisementBannerEditData.end_date
            ? new Date(advertisementBannerEditData.end_date).toISOString().split('T')[0]
            : "",
            banner_image : advertisementBannerEditData.banner_image,
            is_active: advertisementBannerEditData.is_active,
          },
    });
  
    const onSubmit = async (payload: FormData) => {
        const result = await trigger();
        if (result) {
            try{
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE_URL}/admin/AdvertisementBannerUpdate/${advertisementBannerEditData.uuid}`, {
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
              navigate("/special-issue-and-advertisement-banners")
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
          setValue('banner_image',data?.data?.image?.filename)
          toastSuccess(data?.message);
      
        } catch (error: any) {
          toastFailed(error.message);
        }
      }
    function runAfterImageDelete(file: FileUploaderProps) {
        console.log({ onDele: file });
        setValue('banner_image','')
    }

  

   
  
    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                        Special Issues & Advertisement Banner Edit
                        </h2>
                        <Link to="/special-issue-and-advertisement-banners">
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
                                                selected={(item.uuid === advertisementBannerEditData.journal_uuid)}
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
                                                Special Issue/Advertisement title <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("special_issue_advertisement_title")}
                                                id="validation-form-2"
                                                type="text"
                                                name="special_issue_advertisement_title"
                                                className={clsx({
                                                "border-danger": errors.special_issue_advertisement_title,
                                                })}
                                                placeholder="Enter Journal Highlight Name"
                                            />
                                            
                                            {errors.special_issue_advertisement_title && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.special_issue_advertisement_title.message === "string" &&
                                                    errors.special_issue_advertisement_title.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Banner type  */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Banner type <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormSelect
                                                {...register("banner_type")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.banner_type,
                                                    })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event)=>{
                                                setValue("banner_type", event.target.value);
                                                
                                                }}
                                            >
                                                <option>Select Banner Type</option>
                                                <option key="journal" value="journal"
                                                selected={('journal' === advertisementBannerEditData.banner_type)}
                                                >Journal</option>
                                                <option key="covid19" value="covid19"
                                                 selected={('covid19' === advertisementBannerEditData.banner_type)}
                                                >Covid-19</option>
                                                <option key="conference" value="conference"
                                                 selected={('conference' === advertisementBannerEditData.banner_type)}
                                                >Conference</option>
                                                <option key="advertisement" value="advertisement"
                                                 selected={('advertisement' === advertisementBannerEditData.banner_type)}
                                                >Advertisement</option>
                                            </FormSelect>
                                            
                                            {errors.banner_type && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.banner_type.message === "string" &&
                                                    errors.banner_type.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Conference Link */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Conference Link <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("conference_link")}
                                                id="validation-form-2"
                                                type="text"
                                                name="conference_link"
                                                className={clsx({
                                                "border-danger": errors.conference_link,
                                                })}
                                                placeholder="Enter Conference Link"
                                            />
                                            
                                            {errors.conference_link && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.conference_link.message === "string" &&
                                                    errors.conference_link.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                     {/* Banner Image */}
                                     <div className="col-span-12 intro-y lg:col-span-3">
                                    <div className="input-form lg:col-span-6">
                                    <h1>Upload Banner Image<span className="text-danger">*</span></h1>
                                        <ImageUploader
                                            onFileAdded={(img) => getImageFileObject(img)} 
                                            onFileRemoved={(img) => runAfterImageDelete(img)} 
                                        />
                                        {errors.banner_image && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.banner_image.message === "string" &&
                                                    errors.banner_image.message}
                                                </div>
                                            )}
                                        </div>
                                        <span style={{color:'green'}}>Note : Image must be less than 25kb and size(740X90)</span>
                                    </div>
                                     {/* Previous uploaded image */}
                                     <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-6">
                                            <p>Previous uploaded image</p>
                                            <img src={advertisementBannerEditData?.banner_image_url} crossOrigin="anonymous"/>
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
                                            defaultValue={advertisementBannerEditData.is_active ? "true" : "false"} 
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
                                    
                                    {/* Conference / Special issue end Date */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Conference / Special issue end Date <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormInput
                                                {...register("end_date")}
                                                id="validation-form-2"
                                                type="date"
                                                name="end_date"
                                                className={clsx({
                                                "border-danger": errors.end_date,
                                                })}
                                            />
                                            
                                            {errors.end_date && (
                                                <div className="mt-2 text-danger">
                                                {typeof errors.end_date.message === "string" &&
                                                    errors.end_date.message}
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