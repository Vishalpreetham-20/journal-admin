import _ from "lodash";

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
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector } from "react-redux";
import { RootState } from "@/stores/store";
import { useNavigate, Link, useLocation } from 'react-router-dom';
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import clsx from "clsx";
import { json } from "stream/consumers";
import { useState, useEffect } from "react";
import { Base64 } from "@/utils/base64";

interface ArticlePreviewInterface{
    _id: any,
    journal_uuid : any,
    article_title : any,
    doi : any,
    uuid : any,
    
  }
  interface FormData {
    doi: string;
  }

function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('article');

    const [articleData, setArticleData] = useState<ArticlePreviewInterface | null>({_id:"",journal_uuid:"",article_title:"",doi:"",uuid:""});

    useEffect(() => {
        if (encodedData) {
            try {
                // Decode and parse only if encodedData is not null
                const decodedData = Base64.decode(encodedData);
                const data = JSON.parse(decodedData);
                console.log("DATA : ", data)
                setArticleData(data);
            } catch (error) {
                console.error("Failed to parse article data:", error);
            }
        }
    }, [encodedData]);
    const schema = yup
        .object({
            doi: yup.string().required('DOI is required')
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
            doi : articleData?.doi  
        }
    });

    const onSubmit = async (payload: FormData) => {
        const result = await trigger();
        if (result) {
            try{
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE_URL}/admin/Article/updateArticledoi/${articleData?.uuid}`, {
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
      
        {/* BEGIN: Profile Info */}
        <div className="flex items-center justify-center ">
            <div style={{ width: "90%" }} className=" px-5 pt-5 mt-5 intro-y box bg-slate-800 text-white">
                <div className="flex flex-col pb-5 -mx-5  lg:flex-row ">
                    <div className="px-5 ">
                        Add Update DOI for " {articleData?.article_title} "
                    </div> 
                </div>
                <div className="mt-5 flex items-center justify-center">
                    <div>
                    * (Eg : DOI prefix/ISSN last two digits of years, volume number, PDF no)
                    </div>
                    
                </div>
                <div className="flex item-center justify-center">
                <div className="item-center justify-center">
                        <Preview >
                            {/* BEGIN: Validation Form */}
                            <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                               
                                <div className="grid grid-cols-12 gap-12 mt-5">
                                    <div className="col-span-12 intro-y lg:col-span-12">
                                       <div className="input-form">
                                            
                                            <FormInput
                                                {...register("doi")}
                                                id="doi"
                                                type="text"
                                                name="doi"
                                                className={clsx(
                                                    "text-black", 
                                                    {
                                                    "border-danger": errors.doi,
                                                })}
                                                placeholder=""
                                            />
                                            {errors.doi && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.doi.message === "string" &&
                                                        errors.doi.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                
                                    
                                   
                               
                                </div>
                               

                               
                                <div className="grid grid-cols-12 gap-6 mb-5">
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
                </div>
            </div>
        </div>


        {/* END: Profile Info */}
    </>
  );
}

export default Main;
