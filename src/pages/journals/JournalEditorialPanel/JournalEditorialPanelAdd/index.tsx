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
  import { useState } from "react";
  import { CKEditor } from '@ckeditor/ckeditor5-react';
  import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
  import "@/styles/custom.css";

  interface FormData {
    first_name: string;
    last_name: string;
    email: string;
    mobile: string;
  }
  
  function Main() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState<string[]>([]);
    const [manuscriptData, setManuScriptData] = useState<string>('');
    const [hindexDescriptionData, setHindexDescriptionData] = useState<string>('');
    const [aboutJournalData, setAboutJournalData] = useState<string>('');
    const schema = yup
        .object({
            logo: yup.string().required('Logo is required'),
            is_open_access : yup.boolean().required('IS open Access is required'),
            first_name: yup.string().required('First name is required').min(2, 'First name must be at least 2 characters.'),
            last_name: yup.string().required('Last name is required').max(10, 'Last name cannot be more than 10 characters.'),
            email: yup.string().required('Email is required').email('Invalid email address'),
            mobile: yup.string().required('Mobile number is required').matches(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits')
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
            const response = await fetch(`${API_BASE_URL}/reporterAdd`, {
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
              navigate("/reporters")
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

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setCategories(prev =>
            prev.includes(value)
                ? prev.filter(category => category !== value)
                : [...prev, value]
        );
    };
  
    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                        <b style={{color:"green"}}>Journal of Chromatography & Separation Techniques</b>  Add/Edit Editorial Panel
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
                                    <div className="col-span-6 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="last_name"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Editor-in-Chief <span className="text-danger">*</span>
                                                </FormLabel>
                                                <div className="custom-checkbox-select">
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="1"
                                                        checked={categories.includes("1")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Horror
                                                </label>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="2"
                                                        checked={categories.includes("2")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Sci-fi
                                                </label>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="3"
                                                        checked={categories.includes("3")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Action
                                                </label>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="4"
                                                        checked={categories.includes("4")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Drama
                                                </label>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="5"
                                                        checked={categories.includes("5")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Comedy
                                                </label>
                                                </div>
                                                {errors.last_name && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.last_name.message === "string" &&
                                                            errors.last_name.message}
                                                    </div>
                                                )}
                                            </div>
                                    </div>
                                    <div className="col-span-6 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="last_name"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Editorial Board <span className="text-danger">*</span>
                                                </FormLabel>
                                                <div className="custom-checkbox-select">
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="1"
                                                        checked={categories.includes("1")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Horror
                                                </label>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="2"
                                                        checked={categories.includes("2")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Sci-fi
                                                </label>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="3"
                                                        checked={categories.includes("3")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Action
                                                </label>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="4"
                                                        checked={categories.includes("4")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Drama
                                                </label>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        value="5"
                                                        checked={categories.includes("5")}
                                                        onChange={handleCheckboxChange}
                                                    />
                                                    Comedy
                                                </label>
                                            </div>
                                                {errors.last_name && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.last_name.message === "string" &&
                                                            errors.last_name.message}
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