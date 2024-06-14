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
  import Toastify from "toastify-js";
  import clsx from "clsx";
  import { yupResolver } from "@hookform/resolvers/yup";
  import * as yup from "yup";
  import React,{useEffect, useRef, useState} from "react";
  import { Link, useNavigate,useLocation } from "react-router-dom";
  import { toastSuccess, toastFailed } from "@/stores/services/toats";
  import API_BASE_URL from "@/stores/constant";
  

  interface FormData {
    sub_category_name: string;
    language_uuid : string;
    category_uuid: string
  }
  interface FormEditData {
    uuid : string,
    sub_category_name: string;
    language_uuid : string;
    category_uuid: string
    is_active: string;
  }

  interface LanguageData{
    title : string,
    uuid : string
  }

  interface CategoryData{
    category_name : string,
    uuid : string
  }

  function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const subCategoryEditData: FormEditData = location.state;
    const [languageData, setLanguageData] = useState<LanguageData[]>([]);
    const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
    const [language_uuid, setLanguageUuid] = useState("");

    useEffect(()=>{
        setLanguageUuid(subCategoryEditData.language_uuid);
      const getLanguageList = async () => {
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
    
      getLanguageList();
    },[])

    useEffect(()=>{
      const categoryList = async()=>{
        try {
          const accessToken = localStorage.getItem('accessToken');    
          const response = await fetch(`${API_BASE_URL}/dropdown/categoryList/${language_uuid}`, {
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
          setCategoryData(data?.data);
        } catch (error:any) {
          toastFailed(error.message);
        }
      }
      if(language_uuid !== ""){
        categoryList()
      }
    },[language_uuid])
    const schema = yup
      .object({
        language_uuid : yup.string().required("Language is required."),
        category_uuid : yup.string().required("Category is required."),
        sub_category_name : yup.string().required("Sub category name is required.").min(6),
        is_active : yup.string().required("Status is required")
      })
      .required();
  
    const {
      register,
      trigger,
      handleSubmit,
      formState: { errors },
      setValue
    } = useForm({
      mode: "onChange",
      resolver: yupResolver(schema),
      defaultValues: {
        sub_category_name: subCategoryEditData.sub_category_name,
        language_uuid: subCategoryEditData.language_uuid,
        category_uuid: subCategoryEditData.category_uuid,
        is_active: subCategoryEditData.is_active,
      },
    });


    const onSubmit = async (payload: FormData) => {
      const result = await trigger();
      if (result) {
        try {
          const accessToken = localStorage.getItem('accessToken');
          const response = await fetch(`${API_BASE_URL}/subcategoryUpdate/${subCategoryEditData.uuid}`, {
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
          navigate("/sub-categories");
        } catch (error: any) {
          toastFailed(error.message);
        }
      }
    };
  
    return (
      <>
        
        
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
             
                <>
                  <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                    <h2 className="mr-auto text-base font-medium">
                      Sub Category Update
                    </h2>
                    <Link to="/sub-categories">
                      <Button variant="primary">
                          <Lucide icon="CornerUpLeft" />
                      </Button>
                    </Link>
                  </div>
                  <div className="p-5">
                    <Preview>
                      {/* BEGIN: Validation Form */}
                      <form className="validate-form"  onSubmit={handleSubmit(onSubmit)}>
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
                                        onChange={(event)=>{
                                          setValue("language_uuid", event.target.value);
                                          setLanguageUuid(event.target.value);
                                        }}
                                    >
                                        <option>Select Language</option>
                                        {languageData.map((item) => (
                                          <option  
                                          key={item.uuid} 
                                          value={item.uuid}
                                          selected={subCategoryEditData.language_uuid === item.uuid}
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
                                <div className="input-form lg:col-span-6">
                                    <FormLabel
                                        htmlFor="validation-form-1"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Category<span className="text-danger">*</span>
                                    
                                    </FormLabel>
                                    <FormSelect
                                        {...register("category_uuid")}
                                        formSelectSize="lg"
                                        className={clsx({
                                            "sm": "mt-2 mr-2",
                                            "border-danger": errors.category_uuid,
                                            })}
                                        aria-label=".form-select-lg example"
                                        id="validation-form-1"
                                        onChange={(event)=>{
                                          setValue("category_uuid", event.target.value);
                                        }}
                                    >
                                        <option>Select Category</option>
                                        {categoryData.map((item) => (
                                          <option 
                                          key={item.uuid} 
                                          value={item.uuid}
                                          selected={subCategoryEditData.category_uuid === item.uuid}
                                          >{item.category_name}</option>
                                        ))}
                                    </FormSelect>
                                    
                                    {errors.category_uuid && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.category_uuid.message === "string" &&
                                            errors.category_uuid.message}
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
                                        Sub Category Name<span className="text-danger">*</span>
                                        
                                    </FormLabel>
                                    <FormInput
                                        {...register("sub_category_name")}
                                        id="validation-form-2"
                                        type="text"
                                        name="sub_category_name"
                                        className={clsx({
                                        "border-danger": errors.sub_category_name,
                                        })}
                                        placeholder="Enter Sub Category Name"
                                    />
                                    {errors.sub_category_name && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.sub_category_name.message === "string" &&
                                            errors.sub_category_name.message}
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
                                    defaultValue={subCategoryEditData.is_active ? "true" : "false"} 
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
  