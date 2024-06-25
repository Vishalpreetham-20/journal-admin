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
  import { Link, useNavigate } from "react-router-dom";
  import { toastSuccess, toastFailed } from "@/stores/services/toats";
  import API_BASE_URL from "@/stores/constant";
  import { CKEditor } from '@ckeditor/ckeditor5-react';
  import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

  interface FormData {
    sub_category_name: string;
    language_uuid : string;
    category_uuid: string
  }

  

  function Main() {
    const navigate = useNavigate();
    const [pageContent, setPageContent] = useState<string>('');

   
    const schema = yup
      .object({
        language_uuid : yup.string().required("Language is required."),
        page_content : yup.string().required("Page Content required."),
        category_uuid : yup.string().required("Page Content required."),
        sub_category_name : yup.string().required("Sub category name is required.").min(6)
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
    });


    const onSubmit = async (payload: FormData) => {
      const result = await trigger();
      if (result) {
        try {
          const accessToken = localStorage.getItem('accessToken');
          const response = await fetch(`${API_BASE_URL}/subcategoryAdd`, {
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
                      All Page Add
                    </h2>
                    <Link to="/all-page">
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
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Page Heading<span className="text-danger">*</span>
                                        
                                    </FormLabel>
                                    <FormInput
                                        {...register("sub_category_name")}
                                        id="validation-form-2"
                                        type="text"
                                        name="sub_category_name"
                                        className={clsx({
                                        "border-danger": errors.sub_category_name,
                                        })}
                                        placeholder="Enter Page Heading Name"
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
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Page Heading Slug<span className="text-danger">*</span>
                                        &nbsp;<small>(Auto generate)</small>
                                    </FormLabel>
                                    <FormInput
                                        {...register("sub_category_name")}
                                        id="validation-form-2"
                                        type="text"
                                        value="page-heading-name-slug"
                                        name="sub_category_name"
                                        className={clsx({
                                        "border-danger": errors.sub_category_name,
                                        })}
                                        placeholder="Enter Page Heading Slug"
                                        readOnly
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
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Meta Title<span className="text-danger">*</span>
                                        
                                    </FormLabel>
                                    <FormInput
                                        {...register("sub_category_name")}
                                        id="validation-form-2"
                                        type="text"
                                        name="sub_category_name"
                                        className={clsx({
                                        "border-danger": errors.sub_category_name,
                                        })}
                                        placeholder="Meta title"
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
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Meta Discription<span className="text-danger">*</span>
                                        
                                    </FormLabel>
                                    <FormInput
                                        {...register("sub_category_name")}
                                        id="validation-form-2"
                                        type="text"
                                        name="sub_category_name"
                                        className={clsx({
                                        "border-danger": errors.sub_category_name,
                                        })}
                                        placeholder="Meta Description"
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
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Meta Keyword<span className="text-danger">*</span>
                                        
                                    </FormLabel>
                                    <FormInput
                                        {...register("sub_category_name")}
                                        id="validation-form-2"
                                        type="text"
                                        name="sub_category_name"
                                        className={clsx({
                                        "border-danger": errors.sub_category_name,
                                        })}
                                        placeholder="Meta Keyword"
                                    />
                                    {errors.sub_category_name && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.sub_category_name.message === "string" &&
                                            errors.sub_category_name.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="col-span-12 mt-5">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                              About<span className="text-danger">*</span>
                          </FormLabel>
                          <div className="editor-wrapper">
                            <CKEditor
                            
                              editor={ClassicEditor}
                              data={pageContent}
                              onChange={(event: any, editor: any) => {
                                const data = editor.getData();
                                setPageContent(data);
                                setValue("page_content", data)
                              }}

                            />
                            {errors.page_content && (
                                <div className="mt-2 text-danger">
                                    {typeof errors.page_content.message === "string" &&
                                        errors.page_content.message}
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
  