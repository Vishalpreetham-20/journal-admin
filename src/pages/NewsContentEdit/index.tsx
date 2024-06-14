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
  import React,{useEffect, useRef,useState} from "react";
  import { Link, useNavigate, useLocation } from "react-router-dom";
  import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
  import "react-image-upload/dist/index.css";
  import { toastSuccess, toastFailed } from "@/stores/services/toats";
  import API_BASE_URL from "@/stores/constant";

  interface FormData {
    image?: string;
    video_thumbnail_link?: string;
    video_link?: string;
    language_uuid: string;
    title: string;
    category_uuid: string;
    sub_category_uuid: string;
    reporter_uuid: string;
    content_type: string;
    news_content: string;
  }

  interface FormEditData {
    image?: string;
    video_thumbnail_link?: string;
    video_link?: string;
    language_uuid: string;
    title: string;
    category_uuid: string;
    sub_category_uuid: string;
    reporter_uuid: string;
    content_type: string;
    news_content: string;
    is_active : string;
    uuid : string;
  }
  
  interface ReporterData{
    name : string;
    uuid : string
  }

  interface LanguageData{
    title : string;
    uuid : string
  }

  interface CategoryData{
    category_name : string;
    uuid : string
  }
  interface SubCategoryData{
    sub_category_name : string;
    uuid : string
  }
  
  function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const newsContentEditData: FormEditData = location.state;
    const [contentType, setContentType] = useState("");
    const [reporterData, setReporterData] = useState<ReporterData[]>([]);
    const [languageData, setLanguageData] = useState<LanguageData[]>([]);
    const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
    const [subcategoryData, setSubCategoryData] = useState<SubCategoryData[]>([]);
    const [language_uuid, setLanguageUuid] = useState("");
    const [category_uuid, setCategoryUuid] = useState("");
    const [imageUrl, setImageUrl] = useState<any>("");
    
    useEffect(()=>{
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

      const getReporterList = async () => {
        try {
          const accessToken = localStorage.getItem('accessToken');    
          const response = await fetch(`${API_BASE_URL}/reporter/dropdownList`, {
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
          setReporterData(data?.data);
        } catch (error:any) {
          toastFailed(error.message);
        }
      };
      getReporterList();
      getLanguageList();
      setLanguageUuid(newsContentEditData.language_uuid);
      setCategoryUuid(newsContentEditData.category_uuid);
      setImageUrl(newsContentEditData.image);
      setContentType(newsContentEditData.content_type);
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

  useEffect(()=>{
     const subCategoryList = async()=>{
        try {
          const accessToken = localStorage.getItem('accessToken');    
          const response = await fetch(`${API_BASE_URL}/dropdown/subcategoryList/${category_uuid}`, {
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
          setSubCategoryData(data?.data);
        } catch (error:any) {
          toastFailed(error.message);
        }
     }
     if(category_uuid !== ""){
      subCategoryList()
     }
  },[category_uuid])

    const schema = yup
      .object({
        language_uuid: yup.string().required("Language is required"),
        category_uuid: yup.string().required('Category is required'),
        sub_category_uuid: yup.string().default(""),
        reporter_uuid: yup.string().required("Reporter is required"),
        content_type: yup.string().required("Content Type is required."),
        
        image: yup.string().test('is-image-required', 'Image is required', function(value, context) {
          const contentType = context.parent.content_type;
          return contentType === 'image' ? !!value : true;
        }),
        
        video_thumbnail_link: yup.string().test('is-video-thumbnail-required', 'Video thumbnail link is required', function(value, context) {
          const contentType = context.parent.content_type;
          return contentType === 'video' ? !!value : true;
        }),
      
        video_link: yup.string().test('is-video-link-required', 'Video link is required', function(value, context) {
          const contentType = context.parent.content_type;
          return contentType === 'video' ? !!value : true;
        }),
        title: yup.string().required("Title is required.").max(100,"Title length should not be more than 100 characters."),
        news_content: yup.string().required("News Content is required.").max(600,"News Content should not be more than 600 characters."),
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
        image: newsContentEditData.image,
        video_thumbnail_link: newsContentEditData.video_thumbnail_link,
        video_link: newsContentEditData.video_link,
        language_uuid: newsContentEditData.language_uuid,
        title: newsContentEditData.title,
        category_uuid: newsContentEditData.category_uuid,
        sub_category_uuid: newsContentEditData.sub_category_uuid,
        reporter_uuid: newsContentEditData.reporter_uuid,
        content_type: newsContentEditData.content_type,
        news_content: newsContentEditData.news_content,
        is_active : newsContentEditData.is_active
      },
    });
    const onSubmit = async (payload: FormData) => {
      const result = await trigger();
      if (result) {
        try {
            if(imageUrl === payload.image){
                delete payload.image
            }
          const accessToken = localStorage.getItem('accessToken');
          const response = await fetch(`${API_BASE_URL}/newsContentUpdate/${newsContentEditData.uuid}`, {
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
          navigate("/news-content");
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
                      News Content Update
                    </h2>
                    <Link to="/news-content">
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
                                        formSelectSize="sm"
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
                                          selected={newsContentEditData.language_uuid === item.uuid}
                                          >
                                            {item.title}</option>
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
                                        formSelectSize="sm"
                                        className={clsx({
                                            "sm": "mt-2 mr-2",
                                            "border-danger": errors.category_uuid,
                                            })}
                                        aria-label=".form-select-lg example"
                                        id="validation-form-1"
                                        onChange={(event)=>{
                                          setValue("category_uuid", event.target.value);
                                          setCategoryUuid(event.target.value)
                                        }}
                                    >
                                        <option>Select Category</option>
                                        {categoryData.map((item) => (
                                          <option 
                                          key={item.uuid} 
                                          value={item.uuid}
                                          selected={newsContentEditData.category_uuid === item.uuid}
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
                                <div className="input-form lg:col-span-6">
                                    <FormLabel
                                        htmlFor="validation-form-1"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Sub Category
                                    
                                    </FormLabel>
                                    <FormSelect
                                        {...register("sub_category_uuid")}
                                        formSelectSize="sm"
                                        className={clsx({
                                            "sm": "mt-2 mr-2",
                                            "border-danger": errors.sub_category_uuid,
                                            })}
                                        aria-label=".form-select-lg example"
                                        id="validation-form-1"
                                        onChange={(event)=>{
                                          setValue("sub_category_uuid", event.target.value);
                                        }}
                                    >
                                        <option>Select Sub Category</option>
                                        {subcategoryData.map((item) => (
                                          <option 
                                          key={item.uuid} 
                                          value={item.uuid}
                                          selected={newsContentEditData.sub_category_uuid === item.uuid}
                                          >
                                            {item.sub_category_name}</option>
                                        ))}
                                    </FormSelect>
                                    
                                    {errors.sub_category_uuid && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.sub_category_uuid.message === "string" &&
                                            errors.sub_category_uuid.message}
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
                                        Reporter<span className="text-danger">*</span>
                                    
                                    </FormLabel>
                                    <FormSelect
                                        {...register("reporter_uuid")}
                                        formSelectSize="sm"
                                        className={clsx({
                                            "sm": "mt-2 mr-2",
                                            "border-danger": errors.reporter_uuid,
                                            })}
                                        aria-label=".form-select-lg example"
                                        id="validation-form-1"
                                        onChange={(event)=>{
                                          setValue("reporter_uuid", event.target.value);
                                        
                                        }}
                                    >
                                        <option>Select Reporter</option>
                                        {reporterData.map((item) => (
                                          <option 
                                          key={item.uuid} 
                                          value={item.uuid}
                                          selected={newsContentEditData.reporter_uuid === item.uuid}
                                          >{item.name}</option>
                                        ))}
                                    </FormSelect>
                                    
                                    {errors.reporter_uuid && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.reporter_uuid.message === "string" &&
                                            errors.reporter_uuid.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            
                        </div>
                        <div className="grid grid-cols-12 gap-6 mt-5">
                            <div className="col-span-12 intro-y lg:col-span-6">
                                <div className="input-form lg:col-span-6">
                                    <FormLabel
                                        htmlFor="validation-form-1"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        Content Type<span className="text-danger">*</span>
                                    
                                    </FormLabel>
                                    <FormSelect
                                        {...register("content_type")}
                                        formSelectSize="sm"
                                        className={clsx({
                                            "sm": "mt-2 mr-2",
                                            "border-danger": errors.content_type,
                                            })}
                                        aria-label=".form-select-lg example"
                                        id="validation-form-1"
                                        onChange={(event)=>{
                                          setContentType(event.target.value);
                                          setValue("content_type", event.target.value)
                                        }}
                                        defaultValue={newsContentEditData.content_type} 
                                     >
                                        <option value="">Select Content Type</option>
                                        <option value="image" >Image </option>
                                        <option value="video" >Video </option>
                                    </FormSelect>
                                    
                                    {errors.content_type && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.content_type.message === "string" &&
                                            errors.content_type.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        {contentType === 'image' &&<>
                             <div className="flex ">
                             <div className="col-span-12 intro-y lg:col-span-3 mt-5">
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
                            <div className="col-span-12 intro-y lg:col-span-3 ml-5 mt-5">
                               <div className="input-form lg:col-span-3 ml-5" >
                                    Previous Uploaded Image
                                    <img className="mt-3" src={imageUrl} alt="Previous Image" height={100} width={100} crossOrigin="anonymous"/>
                              </div>
                            </div>
                             </div>
                            </>}
                        {contentType === 'video'&&<>
                            <div className="col-span-12 intro-y lg:col-span-6 mt-5">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        
                                        Video Thumbnail Link<span className="text-danger">*</span>
                                    </FormLabel>
                                    <FormInput
                                        {...register("video_thumbnail_link")}
                                        id="validation-form-2"
                                        type="text"
                                        name="video_thumbnail_link"
                                        className={clsx({
                                        "border-danger": errors.video_thumbnail_link,
                                        })}
                                        placeholder="Enter Video thumbnail Link"
                                    />
                                    {errors.video_thumbnail_link && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.video_thumbnail_link.message === "string" &&
                                            errors.video_thumbnail_link.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-span-12 intro-y lg:col-span-6 mt-5">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        
                                        Video Link<span className="text-danger">*</span>
                                    </FormLabel>
                                    <FormInput
                                        {...register("video_link")}
                                        id="validation-form-2"
                                        type="text"
                                        name="video_link"
                                        className={clsx({
                                        "border-danger": errors.video_link,
                                        })}
                                        placeholder="Enter viideo Link"
                                    />
                                    {errors.video_link && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.video_link.message === "string" &&
                                            errors.video_link.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                         </>}  
                        <div className="col-span-12 intro-y lg:col-span-6 mt-5">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        
                                        Title<span className="text-danger">*</span>
                                    </FormLabel>
                                    <FormInput
                                        {...register("title")}
                                        id="validation-form-2"
                                        type="text"
                                        name="title"
                                        className={clsx({
                                        "border-danger": errors.title,
                                        })}
                                        placeholder="Enter title of news"
                                    />
                                    {errors.title && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.title.message === "string" &&
                                            errors.title.message}
                                        </div>
                                    )}
                                </div>
                        </div> 
                        
                            <div className="col-span-12 intro-y lg:col-span-6 mt-5">
                                <div className="input-form">
                                        <FormLabel
                                            htmlFor="validation-form-2"
                                            className="flex flex-col w-full sm:flex-row"
                                        >
                                            
                                            News Content<span className="text-danger">*</span>
                                        </FormLabel>
                                        <FormTextarea
                                            {...register("news_content")}
                                            id="validation-form-2"
                                            rows={10}
                                            name="news_content"
                                            className={clsx({
                                            "border-danger": errors.news_content,
                                            })}
                                            placeholder="Write news content here......."
                                        />
                                        {errors.news_content && (
                                            <div className="mt-2 text-danger">
                                            {typeof errors.news_content.message === "string" &&
                                                errors.news_content.message}
                                            </div>
                                        )}
                                </div>

                                   
                            </div> 
                            <div className="grid grid-cols-12 gap-6 mt-5">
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
                                        defaultValue={newsContentEditData.is_active ? "true" : "false"} 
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
  