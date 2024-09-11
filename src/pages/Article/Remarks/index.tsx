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
  import { Link, useNavigate, useLocation } from "react-router-dom";
  import "react-image-upload/dist/index.css";
  import API_BASE_URL from "@/stores/constant";
  import { toastSuccess, toastFailed } from "@/stores/services/toats";

  import "@/styles/custom.css";
  import { useState } from "react";
 
   
  interface FormData {
    remarks: string;
  
  }
  
  interface dataID{
    article_uuid : string, 
    journal_uuid : string
  }
  
  
  function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const dataId:dataID = location.state;
    const [articleUUID, setArticleUUID] = useState(dataId?.article_uuid);
    const [journalUUIDS, setJournalUUIDS] = useState(dataId?.journal_uuid); 

    const schema = yup
        .object({
            remarks: yup.string().required('Remarks is required'),           
        })
        .required();
  
    const {
        register,
        handleSubmit,
        trigger,
        setValue,
        watch,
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
            const response = await fetch(`${API_BASE_URL}/admin/Article/updateRemarks/${articleUUID}`, {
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
              navigate("/article-list")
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
                            Remarks Update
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

                                    {/** Competing Interests */}
                                   <div className="col-span-12 intro-y lg:col-span-3">
                                        <div className="input-form lg:col-span-4">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Remarks <span className="text-danger">*</span>
                                            
                                            </FormLabel>
                                            <FormTextarea
                                                {...register("remarks")}
                                                id="remarks"
                                                
                                                name="remarks"
                                                className={clsx({
                                                    "border-danger": errors.remarks,
                                                })}
                                                placeholder="Enter Remarks"
                                            />
                                            
                                            {errors.remarks && (
                                            <div className="mt-2 text-danger">
                                                {typeof errors.remarks.message === "string" &&
                                                errors.remarks.message}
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