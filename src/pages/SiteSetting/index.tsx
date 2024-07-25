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
  import { CKEditor } from '@ckeditor/ckeditor5-react';
  import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
  import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
  import "react-image-upload/dist/index.css";

  interface FormData {
    color_logo : any,
    white_logo : any,
    email : any,
    phone : any,
    reprint_advertisement : any,
    address : any,
    registered_address : any,
    copyright_text : any,
    map_iframe : any,
    facebook_icon : any,
    facebook_link : any,
    linkedin_icon : any,
    linkedin_link : any,
    twitter_icon : any,
    twitter_link : any, 
    instagram_icon : any,
    instagram_link : any
  }
  interface socialMediaLink{
    name : string,
    icon : string,
    link : string
  }
  interface FormEditData {
    color_logo : any,
    white_logo : any,
    email : any,
    phone : any,
    reprint_advertisement : any,
    address : any,
    registered_address : any,
    copyright_text : any,
    map_iframe : any,
    social_media_link : socialMediaLink[]
  }
  

 


  function Main() {
    let FormeditDefaultData = {
        color_logo : "",
        white_logo : "",
        email : "",
        phone : "",
        reprint_advertisement : "",
        address : "",
        registered_address : "",
        copyright_text : "",
        map_iframe : "",
        social_media_link : [{name : "",icon :"", link:""}]
    }
    const [address, setAddress] = useState<string>('');
    const [registered_address, setregisteredAddress] = useState<string>('');
    const [mapiframe, setMapiframe] = useState<string>('');
    const [siteSettingEditData, setSiteSettingEditData] = useState<FormEditData>(FormeditDefaultData);
    const [previousUploadedColorLogo, setPreviousUploadedColorLogo] = useState<string | undefined>(
        undefined
      );
    const [previousUploadedWhiteLogo, setPreviousUploadedWhiteLogo] = useState<string | undefined>(
        undefined
      );
    const [update, setUpdate] = useState(9);

    useEffect(()=>{
      const PageData = (async()=>{
        try {
          const accessToken = localStorage.getItem('accessToken');
          const response = await fetch(`${API_BASE_URL}/admin/websitesettingData`, {
            method: 'GET',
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
          setSiteSettingEditData(data.data)
          
          setAddress(data?.data?.address);
          setregisteredAddress(data.data?.registered_address);
          setMapiframe(data?.data?.map_iframe);
          setValue('color_logo',data.data?.color_logo);
          setValue('white_logo',data.data?.white_logo);
          setPreviousUploadedColorLogo(data?.data?.color_logo_url);
          setPreviousUploadedWhiteLogo(data?.data.white_logo_url);
          setValue('phone', data.data?.phone)
          setValue('email', data.data?.email)
          setValue('reprint_advertisement', data.data?.reprint_advertisement)
          setValue('copyright_text', data.data?.copyright_text)
          // setValue('reprint_advertisement', data.data?.reprint_advertisement)

          data.data?.social_media_link.forEach((item: { name: string; icon: any; link: any; }) => {
            if (item?.name === 'facebook') {
              
              setValue('facebook_icon', item.icon || ''); 
              setValue('facebook_link', item.link || '');
            }
            if (item?.name === 'linkedin') {
              
              setValue('linkedin_icon', item.icon || ''); 
              setValue('linkedin_link', item.link || '');
            }
            if (item?.name === 'twitter') {
              
              setValue('twitter_icon', item.icon || ''); 
              setValue('twitter_link', item.link || '');
            }
            if (item?.name === 'instagram') {
              
              setValue('instagram_icon', item.icon || ''); 
              setValue('instagram_link', item.link || '');
            }
            
          });
          
      
        } catch (error: any) {
          toastFailed(error.message);
        }
       })
       PageData();
  },[update])

    const schema = yup
      .object({
        color_logo : yup.string().required("Color Logo is required"),
        white_logo : yup.string().required("White Logo is required."),
        email: yup.string().email("Invalid email format").required("Email is required"),
        phone: yup.string().required("Phone is required"),
        reprint_advertisement: yup.string().required("Reprint/Advertisement is required"),
        address : yup.string().required("Address is required"),
        registered_address : yup.string().required("Registered address is required."),
        copyright_text: yup.string().required("Copyright text is required"),
        map_iframe : yup.string().required("Map iframe is required"),
        facebook_icon : yup.string().required("Facebook icon is requred."),
        facebook_link : yup.string().required('Facebook Link is required'),
        linkedin_icon : yup.string().required('Linkedin icon is required.'),
        linkedin_link : yup.string().required('Linkedin Link is required'),
        twitter_icon : yup.string().required('Twitter icon is required'),
        twitter_link : yup.string().required('Twtter Link is required.'),
        instagram_icon : yup.string().required('Instagram icon is required.'),
        instagram_link : yup.string().required('Instagram  Link is required.')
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
        color_logo: siteSettingEditData?.color_logo || '',
        white_logo: siteSettingEditData?.white_logo || '',
        phone: siteSettingEditData?.phone || '',
        email: siteSettingEditData?.email || ''
      },
    });


    const onSubmit = async (payload: FormData) => {
      const result = await trigger();
      if (result) {
        let social_media_link = [
          {
            name : 'facebook',
            icon : payload.facebook_icon,
            link : payload.facebook_link
          },
          {
            name : 'instagram',
            icon : payload.instagram_icon,
            link : payload.instagram_link
          },
          {
            name : 'twitter',
            icon : payload.twitter_icon,
            link : payload.twitter_link
          },
          {
            name : 'linkedin',
            icon : payload.linkedin_icon,
            link : payload.linkedin_link
          }
        ]
        let payloadData = {
          social_media_link : social_media_link,
          color_logo : payload.color_logo,
          white_logo : payload.white_logo,
          email : payload.email,
          phone : payload.phone,
          reprint_advertisement : payload.reprint_advertisement,
          address : payload.address,
          registered_address : payload.registered_address,
          copyright_text : payload.copyright_text,
          map_iframe : payload.map_iframe
        };
       
        try {
          const accessToken = localStorage.getItem('accessToken');
          const response = await fetch(`${API_BASE_URL}/admin/websitesettingUpdate`, {
            method: 'POST',
            body: JSON.stringify(payloadData),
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
          setUpdate(Math.random());
          toastSuccess(data?.message);
        } catch (error: any) {
          toastFailed(error.message);
        }
      }
    };

    async function getImageFileObjectColorLogo(imageFile: FileUploaderProps) {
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
          setValue('color_logo',data?.data?.image?.filename)
          toastSuccess(data?.message);
      
        } catch (error: any) {
          toastFailed(error.message);
        }
      }
      function runAfterImageDeleteColorLogo(file: FileUploaderProps ) {
        console.log({ onDele: file });
        setValue('color_logo','')
      }

      async function getImageFileObjectWhiteLogo(imageFile: FileUploaderProps) {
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
          setValue('white_logo',data?.data?.image?.filename)
          toastSuccess(data?.message);
      
        } catch (error: any) {
          toastFailed(error.message);
        }
      }
      function runAfterImageDeleteWhiteLogo(file: FileUploaderProps) {
        console.log({ onDele: file });
        setValue('white_logo','')
      }
  
    return (
      <>
        
        
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
             
                <>
                  <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                    <h2 className="mr-auto text-base font-medium">
                      Update Home Page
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
                          
                            <div className="col-span-12 intro-y lg:col-span-3">
                               <div className="input-form lg:col-span-3" >
                                    <h1>Update Color LOGO here<span className="text-danger">*</span></h1>
                                    <ImageUploader
                                        onFileAdded={(img) => getImageFileObjectColorLogo(img)} 
                                        onFileRemoved={(img) => runAfterImageDeleteColorLogo(img)} 
                                    />
                                    {errors.color_logo && (
                                            <div className="mt-2 text-danger">
                                            {typeof errors.color_logo.message === "string" &&
                                                errors.color_logo.message}
                                            </div>
                                        )}
                               
                              </div>
                            </div>
                             
                            <div className="col-span-12 intro-y lg:col-span-3">
                               <div className="input-form lg:col-span-3" >
                                    Previous Uploaded Color LOGO
                                    <img src={previousUploadedColorLogo} alt="Previous Image" height={100} width={100} crossOrigin="anonymous"/>
                              </div>
                            </div>  
                            <div className="col-span-12 intro-y lg:col-span-3">
                               <div className="input-form lg:col-span-3" >
                                    <h1>Update White LOGO here<span className="text-danger">*</span></h1>
                                    <ImageUploader
                                        onFileAdded={(img) => getImageFileObjectWhiteLogo(img)} 
                                        onFileRemoved={(img) => runAfterImageDeleteWhiteLogo(img)} 
                                    />
                                    {errors.white_logo && (
                                            <div className="mt-2 text-danger">
                                            {typeof errors.white_logo.message === "string" &&
                                                errors.white_logo.message}
                                            </div>
                                        )}
                               
                              </div>
                            </div>
                             
                            <div className="col-span-12 intro-y lg:col-span-3">
                               <div className="input-form lg:col-span-3" >
                                    Previous Uploaded White LOGO
                                    <img src={previousUploadedWhiteLogo} alt="Previous Image" height={100} width={100} crossOrigin="anonymous"/>
                              </div>
                            </div> 
                            
                            
                        </div>
                        <div className="grid grid-cols-12 gap-6 mt-5">
                       
                              <div className="input-form lg:col-span-6">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        
                                        Email<span className="text-danger">*</span>
                                    </FormLabel>
                                    <FormInput
                                        {...register("email")}
                                        id="validation-form-2"
                                        type="text"
                                        name="email"
                                        className={clsx({
                                        "border-danger": errors.email,
                                        })}
                                        placeholder="Enter email"
                                    />
                                    {errors.email && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.email.message === "string" &&
                                            errors.email.message}
                                        </div>
                                    )}
                                </div>
                              </div>
                              <div className="input-form lg:col-span-6">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                        
                                        Phone<span className="text-danger">*</span>
                                    </FormLabel>
                                    <FormInput
                                        {...register("phone")}
                                        id="validation-form-2"
                                        type="text"
                                        name="phone"
                                        className={clsx({
                                        "border-danger": errors.phone,
                                        })}
                                        placeholder="Enter Phone Number"
                                    />
                                    {errors.phone && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.phone.message === "string" &&
                                            errors.phone.message}
                                        </div>
                                    )}
                                </div>
                              </div>
                          
                        </div>
                        <div className="grid grid-cols-12 gap-6 mt-5">
                       
                       <div className="input-form lg:col-span-6">
                         <div className="input-form">
                             <FormLabel
                                 htmlFor="validation-form-2"
                                 className="flex flex-col w-full sm:flex-row"
                             >
                                 
                                 Reprint/ Advertisement<span className="text-danger">*</span>
                             </FormLabel>
                             <FormInput
                                 {...register("reprint_advertisement")}
                                 id="validation-form-2"
                                 type="text"
                                 name="reprint_advertisement"
                                 className={clsx({
                                 "border-danger": errors.reprint_advertisement,
                                 })}
                                 placeholder="Enter Reprint/ Advertisement "
                             />
                             {errors.reprint_advertisement && (
                                 <div className="mt-2 text-danger">
                                 {typeof errors.reprint_advertisement.message === "string" &&
                                     errors.reprint_advertisement.message}
                                 </div>
                             )}
                         </div>
                       </div>
                       <div className="input-form lg:col-span-6">
                         <div className="input-form">
                             <FormLabel
                                 htmlFor="validation-form-2"
                                 className="flex flex-col w-full sm:flex-row"
                             >
                                 
                                 Copyright Text<span className="text-danger">*</span>
                             </FormLabel>
                             <FormInput
                                 {...register("copyright_text")}
                                 id="validation-form-2"
                                 type="text"
                                 name="copyright_text"
                                 className={clsx({
                                 "border-danger": errors.copyright_text,
                                 })}
                                 placeholder="Enter Phone Number"
                             />
                             {errors.copyright_text && (
                                 <div className="mt-2 text-danger">
                                 {typeof errors.copyright_text.message === "string" &&
                                     errors.copyright_text.message}
                                 </div>
                             )}
                         </div>
                       </div>
                   
                 </div>
                 <div className="grid grid-cols-12 gap-6 mt-5">
                       
                       <div className="input-form lg:col-span-6">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                             Address<span className="text-danger">*</span>
                          </FormLabel>
                          <div className="editor-wrapper">
                            <CKEditor
                            
                              editor={ClassicEditor}
                              data={address}
                              onChange={(event: any, editor: any) => {
                                const data = editor.getData();
                                setAddress(data);
                                setValue("address", data)
                              }}

                            />
                            {errors.address && (
                                <div className="mt-2 text-danger">
                                    {typeof errors.address.message === "string" &&
                                        errors.address.message}
                                </div>
                            )}
                          </div>
                        </div>
                        <div className="input-form lg:col-span-6">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Registered Address<span className="text-danger">*</span>
                          </FormLabel>
                          <div className="editor-wrapper">
                            <CKEditor
                            
                              editor={ClassicEditor}
                              data={registered_address}
                              onChange={(event: any, editor: any) => {
                                const data = editor.getData();
                                setregisteredAddress(data);
                                setValue("registered_address", data)
                              }}

                            />
                            {errors.registered_address && (
                                <div className="mt-2 text-danger">
                                    {typeof errors.registered_address.message === "string" &&
                                        errors.registered_address.message}
                                </div>
                            )}
                          </div>
                        </div>
                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">
                       
                       <div className="input-form lg:col-span-12">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                             Map Iframe<span className="text-danger">*</span>
                          </FormLabel>
                          <div className="editor-wrapper">
                            <CKEditor
                            
                              editor={ClassicEditor}
                              data={mapiframe}
                              onChange={(event: any, editor: any) => {
                                const data = editor.getData();
                                setMapiframe(data);
                                setValue("map_iframe", data)
                              }}

                            />
                            {errors.map_iframe && (
                                <div className="mt-2 text-danger">
                                    {typeof errors.map_iframe.message === "string" &&
                                        errors.map_iframe.message}
                                </div>
                            )}
                          </div>
                        </div>
                        


                    </div>

                    <div className="grid grid-cols-12 gap-6 mt-5">
                       <div className="input-form lg:col-span-4">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Social Media Name<span className="text-danger">*</span>
                          </FormLabel>
                        
                        </div>   
                        <div className="input-form lg:col-span-4">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Icon<span className="text-danger">*</span>
                          </FormLabel>
                         
                        </div> 
                        <div className="input-form lg:col-span-4">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Lnk<span className="text-danger">*</span>
                          </FormLabel>
                         
                        </div> 
                    </div>
                    <div className="grid grid-cols-12 gap-6 mt-5">
                       <div className="input-form lg:col-span-4">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Facebook<span className="text-danger">*</span>
                          </FormLabel>
                          
                        </div>   
                        <div className="input-form lg:col-span-4">
                         <FormInput
                                 {...register("facebook_icon")}
                                 id="validation-form-2"
                                 type="text"
                                 name="facebook_icon"
                                 className={clsx({
                                 "border-danger": errors.facebook_icon,
                                 })}
                                 placeholder="facebook icon "
                             />
                         
                        </div> 
                        <div className="input-form lg:col-span-4">
                          <FormInput
                                 {...register("facebook_link")}
                                 id="validation-form-2"
                                 type="text"
                                 name="facebook_link"
                                 className={clsx({
                                 "border-danger": errors.facebook_link,
                                 })}
                                 placeholder="facebook Link"
                             />
                         
                        </div> 
                    </div>
                    <div className="grid grid-cols-12 gap-6 mt-5">
                       <div className="input-form lg:col-span-4">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Linkedin<span className="text-danger">*</span>
                          </FormLabel>
                          
                        </div>   
                        <div className="input-form lg:col-span-4">
                         <FormInput
                                 {...register("linkedin_icon")}
                                 id="validation-form-2"
                                 type="text"
                                 name="linkedin_icon"
                                 className={clsx({
                                 "border-danger": errors.linkedin_icon,
                                 })}
                                 placeholder= "Linkedin Icon"
                             />
                         
                        </div> 
                        <div className="input-form lg:col-span-4">
                          <FormInput
                                 {...register("linkedin_link")}
                                 id="validation-form-2"
                                 type="text"
                                 name="linkedin_link"
                                 className={clsx({
                                 "border-danger": errors.linkedin_link,
                                 })}
                                 placeholder="linkedin url"
                             />
                         
                        </div> 
                    </div>
                    <div className="grid grid-cols-12 gap-6 mt-5">
                       <div className="input-form lg:col-span-4">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Twitter<span className="text-danger">*</span>
                          </FormLabel>
                          
                        </div>   
                        <div className="input-form lg:col-span-4">
                         <FormInput
                                 {...register("twitter_icon")}
                                 id="validation-form-2"
                                 type="text"
                                 name="twitter_icon"
                                 className={clsx({
                                 "border-danger": errors.twitter_icon,
                                 })}
                                 placeholder= "Twitter icon"
                             />
                         
                        </div> 
                        <div className="input-form lg:col-span-4">
                          <FormInput
                                 {...register("twitter_link")}
                                 id="validation-form-2"
                                 type="text"
                                 name="twitter_link"
                                 className={clsx({
                                 "border-danger": errors.twitter_link,
                                 })}
                                 placeholder="Twitter url"
                             />
                         
                        </div> 
                    </div>  
                    <div className="grid grid-cols-12 gap-6 mt-5">
                       <div className="input-form lg:col-span-4">
                          <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Instagram<span className="text-danger">*</span>
                          </FormLabel>
                          
                        </div>   
                        <div className="input-form lg:col-span-4">
                         <FormInput
                                 {...register("instagram_icon")}
                                 id="validation-form-2"
                                 type="text"
                                 name="instagram_icon"
                                 className={clsx({
                                 "border-danger": errors.instagram_icon,
                                 })}
                                 placeholder= "Instagram icon"
                             />
                         
                        </div> 
                        <div className="input-form lg:col-span-4">
                          <FormInput
                                 {...register("instagram_link")}
                                 id="validation-form-2"
                                 type="text"
                                 name="instagram_link"
                                 className={clsx({
                                 "border-danger": errors.instagram_link,
                                 })}
                                 placeholder="Instagram url"
                             />
                         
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
  