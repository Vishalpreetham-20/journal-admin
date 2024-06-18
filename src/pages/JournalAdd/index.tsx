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
  
  interface FormData {
    first_name: string;
    last_name: string;
    email: string;
    mobile: string;
  }
  
  function Main() {
    const navigate = useNavigate();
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
  
    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                            Reporter Add
                        </h2>
                        <Link to="/reporters">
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
                                                {...register("first_name")}
                                                id="first_name"
                                                type="text"
                                                name="first_name"
                                                className={clsx({
                                                    "border-danger": errors.first_name,
                                                })}
                                                placeholder="Enter First Name"
                                            />
                                            {errors.first_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.first_name.message === "string" &&
                                                        errors.first_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Journal Logo */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                    <div className="input-form lg:col-span-6">
                                    <h1>Upload Journal Logo here<span className="text-danger">*</span></h1>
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
                                                ISSN <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("last_name")}
                                                id="last_name"
                                                type="text"
                                                name="last_name"
                                                className={clsx({
                                                    "border-danger": errors.last_name,
                                                })}
                                                placeholder="Enter ISSN Number"
                                            />
                                            {errors.last_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.last_name.message === "string" &&
                                                        errors.last_name.message}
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
                                                Wahtsapp Number<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("mobile")}
                                                id="mobile"
                                                type="text"
                                                name="mobile"
                                                className={clsx({
                                                    "border-danger": errors.mobile,
                                                })}
                                                placeholder="+91- XXXXXXXXXX"
                                            />
                                            {errors.mobile && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.mobile.message === "string" &&
                                                        errors.mobile.message}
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
                                            Is Open For Access<span className="text-danger">*</span>
                                            </FormLabel>
                    
                                            <FormSelect
                                            {...register("is_open_access")}
                                            className="w-full mt-3 !box sm:mt-0"
                                            // defaultValue={journalClassificationEditData.is_active ? "true" : "false"} 
                                            // onChange={(event)=>{setValue("is_active", event.target.value)}}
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

                                    {/* H-index */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                H-index <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("last_name")}
                                                id="last_name"
                                                type="text"
                                                name="last_name"
                                                className={clsx({
                                                    "border-danger": errors.last_name,
                                                })}
                                                placeholder="Enter Journal H-index"
                                            />
                                            {errors.last_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.last_name.message === "string" &&
                                                        errors.last_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Cite Score */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Cite Score <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("last_name")}
                                                id="last_name"
                                                type="text"
                                                name="last_name"
                                                className={clsx({
                                                    "border-danger": errors.last_name,
                                                })}
                                                placeholder="Enter Journal Cite Score"
                                            />
                                            {errors.last_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.last_name.message === "string" &&
                                                        errors.last_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Imapct Factor */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Impact Factor <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("last_name")}
                                                id="last_name"
                                                type="text"
                                                name="last_name"
                                                className={clsx({
                                                    "border-danger": errors.last_name,
                                                })}
                                                placeholder="Enter Journal Impact Factor"
                                            />
                                            {errors.last_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.last_name.message === "string" &&
                                                        errors.last_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Publication Time */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Publication Time <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("last_name")}
                                                id="last_name"
                                                type="text"
                                                name="last_name"
                                                className={clsx({
                                                    "border-danger": errors.last_name,
                                                })}
                                                placeholder="Enter Journal Publication Time"
                                            />
                                            {errors.last_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.last_name.message === "string" &&
                                                        errors.last_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Processing Time */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Processing Time <span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("last_name")}
                                                id="last_name"
                                                type="text"
                                                name="last_name"
                                                className={clsx({
                                                    "border-danger": errors.last_name,
                                                })}
                                                placeholder="Enter Journal Processing Time"
                                            />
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