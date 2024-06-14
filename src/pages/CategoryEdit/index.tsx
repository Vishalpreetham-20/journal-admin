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
  import React,{useEffect, useRef, useState} from "react";
  import { Link,useNavigate, useLocation } from "react-router-dom";
  import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
  import "react-image-upload/dist/index.css";
  import { toastSuccess, toastFailed } from "@/stores/services/toats";
  import API_BASE_URL from "@/stores/constant";


  interface FormData {
    category_name: string;
    language_uuid : string;
    image: string
  }
  interface LanguageData{
    title : string,
    uuid : string
  }

  interface FormEditData {
    category_name: string;
    language_uuid : string;
    image: string;
    image_url : string;
    is_active: string;
    uuid : string;
  }
  
  function Main() {
    const navigate = useNavigate();
    const [languageData, setLanguageData] = useState<LanguageData[]>([]);
    const location = useLocation();
    const categoryEditData: FormEditData = location.state;
    const [previousImage, setPreviousImage] = useState<string | undefined>(
        undefined
      );

    useEffect(()=>{
      const languageList = async () => {
        try {
          const accessToken = localStorage.getItem('accessToken');    
          const response = await fetch(`${API_BASE_URL}/dropdown/languageList`, {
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
          setLanguageData(data?.data);
        } catch (error:any) {
          toastFailed(error.message);
        }
      };
    
      languageList();
      setPreviousImage(categoryEditData.image_url);
    },[])

    const schema = yup
      .object({
        category_name: yup.string().required("Category is required.").min(2),
        language_uuid: yup.string().required("Language is required."),
        image: yup.string().required('Image is required'),
        is_active: yup.string().required('Status is required')
      })
      .required();
  
    const {
      register,
      trigger,
      handleSubmit,
      setValue,
      formState: { errors },
    } = useForm({
      mode: "onChange",
      resolver: yupResolver(schema),
      defaultValues: {
        category_name: categoryEditData.category_name,
        language_uuid: categoryEditData.language_uuid,
        image: categoryEditData.image,
        is_active: categoryEditData.is_active,
      },
    });
    
    const onSubmit = async (payload: FormData) => {
      const result = await trigger();
      if (result) {
        try {
          const accessToken = localStorage.getItem('accessToken');
          const response = await fetch(`${API_BASE_URL}/categoryUpdate/${categoryEditData.uuid}`, {
            method: 'PUT',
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
          navigate("/categories");
        } catch (error: any) {
          toastFailed(error.message);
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
        setValue('image',data?.data?.image?.filename)
        toastSuccess(data?.message);
    
      } catch (error: any) {
        toastFailed(error.message);
      }
    }
    function runAfterImageDelete(file: FileUploaderProps) {
      console.log({ onDele: file });
      setValue('image','')
    }
  
    return (
      <>
        
        
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
             
                <>
                  <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                    <h2 className="mr-auto text-base font-medium">
                      Category Update
                    </h2>
                    <Link to="/categories">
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
                            <div className="col-span-12 intro-y lg:col-span-6">
                                <div className="input-form lg:col-span-6">
                                    <FormLabel
                                        htmlFor="validation-form-1"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Language<span className="text-danger">*</span>
                                    
                                    </FormLabel>
                                    <FormSelect
                                        {...register("language_uuid")}
                                        formSelectSize="lg"
                                        className={clsx({
                                          "sm": "mt-2 mr-2",
                                          "border-danger": errors.language_uuid,
                                        })}
                                        aria-label=".form-select-lg example"
                                        id="validation-form-1"
                                        
                                        onChange={(event)=>{setValue("language_uuid", event.target.value)}}
                                      >
                                        <option value="">Select Language</option>
                                        {languageData.map((item) => (
                                          <option  
                                          key={item.uuid} 
                                          value={item.uuid}
                                          selected={categoryEditData.language_uuid === item.uuid}
                                          >{item.title}</option>
                                        ))}
                                    </FormSelect>
                                    
                                    {errors.language_uuid && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.language_uuid.message === "string" &&
                                            errors.language_uuid.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-span-12 intro-y lg:col-span-6">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Category Name<span className="text-danger">*</span>
                                        
                                    </FormLabel>
                                    <FormInput
                                        {...register("category_name")}
                                        id="validation-form-2"
                                        type="text"
                                        name="category_name"
                                        className={clsx({
                                        "border-danger": errors.category_name,
                                        })}
                                        placeholder="Enter Category Name"
                                    />
                                    {errors.category_name && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.category_name.message === "string" &&
                                            errors.category_name.message}
                                        </div>
                                    )}
                                </div>
                            </div>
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
                                    defaultValue={categoryEditData.is_active ? "true" : "false"} 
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
                            <div className="col-span-12 intro-y lg:col-span-3">
                               <div className="input-form lg:col-span-3">
                                 <h1>Upload image here<span className="text-danger">*</span></h1>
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
                            <div className="col-span-12 intro-y lg:col-span-3">
                               <div className="input-form lg:col-span-3" >
                                    Previous Uploaded Image
                                    <img src={previousImage} alt="Previous Image" height={100} width={100} crossOrigin="anonymous"/>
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
  