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
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";
import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
import "react-image-upload/dist/index.css";
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input';
import Switch from 'react-switch';

// interface FormData {
//   color_logo: any,
//   white_logo: any,
//   email: any,
//   phone: any,
//   reprint_advertisement?: any,
//   address: any,
//   registered_address: any,
//   copyright_text: any,
//   map_iframe: any,
//   facebook_icon: any,
//   facebook_link: any,
//   facebook_is_active: any,
//   linkedin_icon: any,
//   linkedin_link: any,
//   linkedin_is_active: any,
//   twitter_icon: any,
//   twitter_link: any,
//   twitter_is_active: any,
//   instagram_icon: any,
//   instagram_link: any,
//   instagram_is_active: any
// }
// interface socialMediaLink {
//   name: string,
//   icon: string,
//   link: string,
//   is_active: boolean
// }
// interface FormEditData {
//   color_logo: any,
//   white_logo: any,
//   email: any,
//   phone: any,
//   reprint_advertisement?: any,
//   address: any,
//   registered_address: any,
//   copyright_text: any,
//   map_iframe: any,
//   social_media_link: socialMediaLink[]
// }

interface FormData {
  color_logo?: string | null;
  white_logo?: string | null;
  email?: string | null;
  phone?: string | null;
  reprint_advertisement?: string | null;
  address?: string | null;
  registered_address?: string | null;
  copyright_text?: string | null;
  map_iframe?: string | null;
  facebook_icon?: string | null;
  facebook_link?: string | null;
  facebook_is_active?: boolean | null; // <-- changed to boolean
  linkedin_icon?: string | null;
  linkedin_link?: string | null;
  linkedin_is_active?: boolean | null;
  twitter_icon?: string | null;
  twitter_link?: string | null;
  twitter_is_active?: boolean | null;
  instagram_icon?: string | null;
  instagram_link?: string | null;
  instagram_is_active?: boolean | null;
}

interface socialMediaLink {
  name: string;
  icon: string;
  link: string;
  is_active: boolean;
}

interface FormEditData {
  color_logo: any;
  white_logo: any;
  email: any;
  phone: any;
  reprint_advertisement?: any;
  address: any;
  registered_address: any;
  copyright_text: any;
  map_iframe: any;
  social_media_link: socialMediaLink[];
}

// ... rest of your component code remains unchanged


// Custom Upload Adapter Plugin
function MyCustomUploadAdapterPlugin(editor: { plugins: { get: (arg0: string) => { (): any; new(): any; createUploadAdapter: (loader: any) => MyUploadAdapter; }; }; }) {
  editor.plugins.get('FileRepository').createUploadAdapter = (loader: any) => {
    return new MyUploadAdapter(loader);
  };
}

// Implementation of Upload Adapter
class MyUploadAdapter {
  loader: any;
  constructor(loader: any) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file
      .then((file: string | Blob) => {
        return new Promise((resolve, reject) => {
          const formData = new FormData();
          formData.append('upload', file);

          fetch(`${API_BASE_URL}/upload/editorimage`, {
            method: 'POST',
            body: formData,
          })
            .then((response) => response.json())
            .then((data) => {
              console.log(data.url)
              resolve({
                default: data.url, // Ensure your API responds with the uploaded file URL
              });
            })
            .catch((error) => {
              reject(error);
            });
        });
      });
  }

  abort() {
    // Handle the abort logic if necessary
  }
}

// Custom Headings Plugin
function MyCustomHeadingsPlugin(editor: { config: { set: (arg0: string, arg1: any) => void; }; }) {
  // Define custom heading options
  const headingOptions = [
    { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
    { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
    { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
    { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' },
    // { model: 'heading4', view: 'h4', title: 'Heading 4', class: 'ck-heading_heading4' },

  ];

  // Set the heading options in the editor configuration
  editor.config.set('heading.options', headingOptions);
}

function Main() {
  let FormeditDefaultData = [{
    color_logo: "",
    white_logo: "",
    email: "",
    phone: "",
    reprint_advertisement: "",
    address: "",
    registered_address: "",
    copyright_text: "",
    map_iframe: "",
    social_media_link: [{ name: "", icon: "", link: "", is_active: false }]
  }]
  const [address, setAddress] = useState<string>('');
  const [registered_address, setregisteredAddress] = useState<string>('');
  const [mapiframe, setMapiframe] = useState<string>('');

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const images = containerRef.current.querySelectorAll("img");
      images.forEach((img) => {
        img.setAttribute("crossorigin", "anonymous");
      });
    }
  }, [address, registered_address, mapiframe]);

  const [siteSettingEditData, setSiteSettingEditData] = useState<FormEditData[]>(FormeditDefaultData);
  const [previousUploadedColorLogo, setPreviousUploadedColorLogo] = useState<string | undefined>(
    undefined
  );
  const [previousUploadedWhiteLogo, setPreviousUploadedWhiteLogo] = useState<string | undefined>(
    undefined
  );
  const [update, setUpdate] = useState(9);
  const [phone, setPhone] = useState("");
  const [isActiveFacebook, setIsActiveFacebook] = useState<boolean>(false);
  const [isActiveLinkedin, setIsActiveLinkedin] = useState<boolean>(false);
  const [isActiveTwitter, setIsActiveTwitter] = useState<boolean>(false);
  const [isActiveInstagram, setIsActiveInstagram] = useState<boolean>(false);
  useEffect(() => {
    const PageData = (async () => {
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

        if (data.data.length > 0) {
          setAddress(data?.data[0]?.address);
          setregisteredAddress(data.data[0]?.registered_address);
          setMapiframe(data?.data[0]?.map_iframe);
          setValue('color_logo', data.data[0]?.color_logo);
          setValue('white_logo', data.data[0]?.white_logo);
          setPreviousUploadedColorLogo(data?.data[0]?.color_logo_url);
          setPreviousUploadedWhiteLogo(data?.data[0].white_logo_url);
          setValue('phone', data.data[0]?.phone)
          setPhone(data.data[0]?.phone)
          setValue('email', data.data[0]?.email)
          setValue('reprint_advertisement', data.data[0]?.reprint_advertisement)
          setValue('copyright_text', data.data[0]?.copyright_text)

          // setValue('reprint_advertisement', data.data?.reprint_advertisement)

          data.data[0]?.social_media_link.forEach((item: { name: string; icon: any; link: any; is_active: any }) => {
            if (item?.name === 'facebook') {

              setValue('facebook_icon', item.icon || '');
              setValue('facebook_link', item.link || '');
              setValue("facebook_is_active", item.is_active || false);
              setIsActiveFacebook(item.is_active || false)
            }
            if (item?.name === 'linkedin') {

              setValue('linkedin_icon', item.icon || '');
              setValue('linkedin_link', item.link || '');
              setValue("linkedin_is_active", item.is_active || false);
              setIsActiveLinkedin(item.is_active || false)
            }
            if (item?.name === 'twitter') {

              setValue('twitter_icon', item.icon || '');
              setValue('twitter_link', item.link || '');
              setValue("twitter_is_active", item.is_active || false);
              setIsActiveTwitter(item.is_active || false)
            }
            if (item?.name === 'instagram') {

              setValue('instagram_icon', item.icon || '');
              setValue('instagram_link', item.link || '');
              setValue("instagram_is_active", item.is_active || false);
              setIsActiveInstagram(item.is_active || false)
            }

          });
        }


      } catch (error: any) {
        toastFailed(error.message);
      }
    })
    PageData();
  }, [update])

  // const schema = yup
  //   .object({
  //     color_logo: yup.string().required("Color Logo is required"),
  //     white_logo: yup.string().required("White Logo is required."),
  //     email: yup.string().email("Invalid email format").required("Email is required"),
  //     phone: yup.string().required("Phone is required"),
  //     reprint_advertisement: yup.string().notRequired(),
  //     address: yup.string().required("Address is required"),
  //     registered_address: yup.string().required("Registered address is required."),
  //     copyright_text: yup.string().required("Copyright text is required"),
  //     map_iframe: yup.string().required(),
  //     facebook_icon: yup.string().required("Facebook icon is requred."),
  //     facebook_link: yup.string().required('Facebook Link is required'),
  //     facebook_is_active: yup.boolean().required('Facebook is active required'),
  //     linkedin_icon: yup.string().required('Linkedin icon is required.'),
  //     linkedin_link: yup.string().required('Linkedin Link is required'),
  //     linkedin_is_active: yup.boolean().required('Linkedin is active required'),
  //     twitter_icon: yup.string().required('Twitter icon is required'),
  //     twitter_link: yup.string().required('Twtter Link is required.'),
  //     twitter_is_active: yup.boolean().required('Twitter is active required'),
  //     instagram_icon: yup.string().required('Instagram icon is required.'),
  //     instagram_link: yup.string().required('Instagram  Link is required.'),
  //     instagram_is_active: yup.boolean().required('Instagram is active required'),
  //   })
  //   .required();

  const schema = yup
    .object({
      color_logo: yup.string().nullable(),
      white_logo: yup.string().nullable(),
      email: yup.string().nullable(),
      phone: yup.string().nullable(),
      reprint_advertisement: yup.string().nullable(),
      address: yup.string().nullable(),
      registered_address: yup.string().nullable(),
      copyright_text: yup.string().nullable(),
      map_iframe: yup.string().nullable(),
      facebook_icon: yup.string().nullable(),
      facebook_link: yup.string().nullable(),
      facebook_is_active: yup.boolean().nullable(),
      linkedin_icon: yup.string().nullable(),
      linkedin_link: yup.string().nullable(),
      linkedin_is_active: yup.boolean().nullable(),
      twitter_icon: yup.string().nullable(),
      twitter_link: yup.string().nullable(),
      twitter_is_active: yup.boolean().nullable(),
      instagram_icon: yup.string().nullable(),
      instagram_link: yup.string().nullable(),
      instagram_is_active: yup.boolean(),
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
      color_logo: siteSettingEditData[0]?.color_logo || '',
      white_logo: siteSettingEditData[0]?.white_logo || '',
      phone: siteSettingEditData[0]?.phone || '',
      email: siteSettingEditData[0]?.email || ''
    },
  });


  const onSubmit = async (payload: FormData) => {
    const result = await trigger();
    if (result) {
      let social_media_link = [
        {
          name: 'facebook',
          icon: payload.facebook_icon,
          link: payload.facebook_link,
          is_active: payload.facebook_is_active
        },
        {
          name: 'instagram',
          icon: payload.instagram_icon,
          link: payload.instagram_link,
          is_active: payload.instagram_is_active
        },
        {
          name: 'twitter',
          icon: payload.twitter_icon,
          link: payload.twitter_link,
          is_active: payload.twitter_is_active
        },
        {
          name: 'linkedin',
          icon: payload.linkedin_icon,
          link: payload.linkedin_link,
          is_active: payload.linkedin_is_active
        }
      ]
      let payloadData = {
        social_media_link: social_media_link,
        color_logo: payload.color_logo,
        white_logo: payload.white_logo,
        email: payload.email,
        phone: payload.phone,
        reprint_advertisement: payload.reprint_advertisement,
        address: payload.address,
        registered_address: payload.registered_address,
        copyright_text: payload.copyright_text,
        map_iframe: payload.map_iframe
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
      setValue('color_logo', data?.data?.image?.filename)
      toastSuccess(data?.message);

    } catch (error: any) {
      toastFailed(error.message);
    }
  }
  function runAfterImageDeleteColorLogo(file: FileUploaderProps) {
    console.log({ onDele: file });
    setValue('color_logo', '')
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
      setValue('white_logo', data?.data?.image?.filename)
      toastSuccess(data?.message);

    } catch (error: any) {
      toastFailed(error.message);
    }
  }
  function runAfterImageDeleteWhiteLogo(file: FileUploaderProps) {
    console.log({ onDele: file });
    setValue('white_logo', '')
  }

  const handlePhoneChange = (value: any) => {
    setPhone(value);
    setValue('phone', value);
  };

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
          <div className="p-5" ref={containerRef}>
            <Preview>
              {/* BEGIN: Validation Form */}
              <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-12 gap-6 mt-5">

                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3" >
                      <h1>Update Color LOGO here
                        {/* <span className="text-danger">*</span> */}
                      </h1>
                      <ImageUploader
                        onFileAdded={(img) => getImageFileObjectColorLogo(img)}
                        onFileRemoved={(img) => runAfterImageDeleteColorLogo(img)}
                      />
                      {/* {errors.color_logo && (
                        <div className="mt-2 text-danger">
                          {typeof errors.color_logo.message === "string" &&
                            errors.color_logo.message}
                        </div>
                      )} */}

                    </div>
                  </div>

                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3" >
                      Previous Uploaded Color LOGO
                      <img src={previousUploadedColorLogo} alt="Previous Image" height={100} width={100} crossOrigin="anonymous" />
                    </div>
                  </div>
                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3" >
                      <h1>Update White LOGO here
                        {/* <span className="text-danger">*</span> */}
                      </h1>
                      <ImageUploader
                        onFileAdded={(img) => getImageFileObjectWhiteLogo(img)}
                        onFileRemoved={(img) => runAfterImageDeleteWhiteLogo(img)}
                      />
                      {/* {errors.white_logo && (
                        <div className="mt-2 text-danger">
                          {typeof errors.white_logo.message === "string" &&
                            errors.white_logo.message}
                        </div>
                      )} */}

                    </div>
                  </div>

                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3" >
                      Previous Uploaded White LOGO
                      <img src={previousUploadedWhiteLogo} alt="Previous Image" height={100} width={100} crossOrigin="anonymous" />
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

                        Email
                        {/* <span className="text-danger">*</span> */}
                      </FormLabel>
                      <FormInput
                        {...register("email")}
                        id="validation-form-2"
                        type="text"
                        name="email"
                        // className={clsx({
                        //   "border-danger": errors.email,
                        // })}
                        placeholder="Enter email"
                      />
                      {/* {errors.email && (
                        <div className="mt-2 text-danger">
                          {typeof errors.email.message === "string" &&
                            errors.email.message}
                        </div>
                      )} */}
                    </div>
                  </div>
                  <div className="input-form lg:col-span-6">
                    <div className="input-form">
                      <FormLabel
                        htmlFor="validation-form-2"
                        className="flex flex-col w-full sm:flex-row"
                      >

                        Phone
                        {/* <span className="text-danger">*</span> */}
                      </FormLabel>
                      {/* <FormInput
                                        {...register("phone")}
                                        id="validation-form-2"
                                        type="text"
                                        name="phone"
                                        className={clsx({
                                        "border-danger": errors.phone,
                                        })}
                                        placeholder="Enter Phone Number"
                                    /> */}
                      <PhoneInput
                        {...register("phone")}
                        international
                        defaultCountry="US"
                        value={phone}
                        // className={clsx(
                        //   "w-full p-2 border rounded-lg focus:outline-none focus:ring-2",
                        //   {
                        //     "border-red-500": errors.phone,
                        //     "border-gray-300": !errors.phone
                        //   }
                        // )}
                        onChange={handlePhoneChange} />
                      {/* {errors.phone && (
                        <div className="mt-2 text-danger">
                          {typeof errors.phone.message === "string" &&
                            errors.phone.message}
                        </div>
                      )} */}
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

                        Reprint/ Advertisement
                        {/* <span className="text-danger"></span> */}
                      </FormLabel>
                      <FormInput
                        {...register("reprint_advertisement")}
                        id="validation-form-2"
                        type="text"
                        name="reprint_advertisement"
                        // className={clsx({
                        //   "border-danger": errors.reprint_advertisement,
                        // })}
                        placeholder="Enter Reprint/ Advertisement "
                      />
                      {/* {errors.reprint_advertisement && (
                        <div className="mt-2 text-danger">
                          {typeof errors.reprint_advertisement.message === "string" &&
                            errors.reprint_advertisement.message}
                        </div>
                      )} */}
                    </div>
                  </div>
                  <div className="input-form lg:col-span-6">
                    <div className="input-form">
                      <FormLabel
                        htmlFor="validation-form-2"
                        className="flex flex-col w-full sm:flex-row"
                      >

                        Copyright Text
                        {/* <span className="text-danger">*</span> */}
                      </FormLabel>
                      <FormInput
                        {...register("copyright_text")}
                        id="validation-form-2"
                        type="text"
                        name="copyright_text"
                        // className={clsx({
                        //   "border-danger": errors.copyright_text,
                        // })}
                        placeholder="Enter Phone Number"
                      />
                      {/* {errors.copyright_text && (
                        <div className="mt-2 text-danger">
                          {typeof errors.copyright_text.message === "string" &&
                            errors.copyright_text.message}
                        </div>
                      )} */}
                    </div>
                  </div>

                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">

                  <div className="input-form lg:col-span-6">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Address
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>
                    <div className="editor-wrapper">
                      <style>
                        {`
                                                    /* Nuclear approach to force blue links in CKEditor */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a,
                                                    .editor-wrapper .ck-editor__editable[contenteditable="true"] a,
                                                    .editor-wrapper .ck-content[contenteditable="true"] a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                      .editor-wrapper .ck-content a,
                                                      .editor-wrapper .ck-content a * {
                                                        color: #0066cc !important;
                                                       text-decoration: underline !important;
                                                    }  
                                                    
                                                    /* Override any parent element colors */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force blue color for any link with href */
                                                    .editor-wrapper .ck-editor__editable a[href],
                                                    .editor-wrapper .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[href] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Target specific elements that might inherit colors */
                                                    .editor-wrapper .ck-editor__editable p a,
                                                    .editor-wrapper .ck-content p a,
                                                    .editor-wrapper .ck-editor__editable div a,
                                                    .editor-wrapper .ck-content div a,
                                                    .editor-wrapper .ck-editor__editable span a,
                                                    .editor-wrapper .ck-content span a,
                                                    .editor-wrapper .ck-editor__editable li a,
                                                    .editor-wrapper .ck-content li a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Hover states */
                                                    .editor-wrapper .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-editor__editable * a:hover,
                                                    .editor-wrapper .ck-content * a:hover {
                                                        color: #0052a3 !important;
                                                    }
                                                    
                                                    /* Visited states */
                                                    .editor-wrapper .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-editor__editable * a:visited,
                                                    .editor-wrapper .ck-content * a:visited {
                                                        color: #0066cc !important;
                                                    }
                                                    
                                                    /* Final override for any remaining cases */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Additional aggressive selectors for dark text */
                                                    .editor-wrapper .ck-editor__editable a[data-link-color="blue"],
                                                    .editor-wrapper .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[data-link-color="blue"] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force override for any inherited colors from parent elements */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Override any CSS custom properties */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                `}
                      </style>
                      <CKEditor
                        config={{
                          extraPlugins: [MyCustomUploadAdapterPlugin, MyCustomHeadingsPlugin], // Custom plugin
                          toolbar: {
                            items: [
                              'undo', 'redo',
                              '|',
                              'heading',
                              '|',
                              'bold',
                              'italic',
                              'strikethrough',
                              'underline',
                              // 'code',
                              'subscript', // Add Subscript
                              'superscript', // Optional
                              '|',
                              'alignment',
                              'link',
                              'bulletedList',
                              'numberedList',
                              'blockQuote',
                              '|',
                              'insertTable',
                              // 'tableColumn',
                              // 'tableRow',
                              // 'mergeTableCells',
                              '|',
                              'mediaEmbed',
                              'imageUpload',
                            ],
                          },
                        }}
                        editor={ClassicExtended}
                        data={address}
                        onChange={(event: any, editor: any) => {
                          const data = editor.getData();
                          setAddress(data);
                          setValue("address", data)
                        }}

                      />
                      {/* {errors.address && (
                        <div className="mt-2 text-danger">
                          {typeof errors.address.message === "string" &&
                            errors.address.message}
                        </div>
                      )} */}
                    </div>
                  </div>
                  <div className="input-form lg:col-span-6">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Registered Address
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>
                    <div className="editor-wrapper">
                    <style>
                                                {`
                                                    /* Nuclear approach to force blue links in CKEditor */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a,
                                                    .editor-wrapper .ck-editor__editable[contenteditable="true"] a,
                                                    .editor-wrapper .ck-content[contenteditable="true"] a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                      .editor-wrapper .ck-content a,
                                                      .editor-wrapper .ck-content a * {
                                                        color: #0066cc !important;
                                                       text-decoration: underline !important;
                                                    }  
                                                    
                                                    /* Override any parent element colors */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force blue color for any link with href */
                                                    .editor-wrapper .ck-editor__editable a[href],
                                                    .editor-wrapper .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[href] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Target specific elements that might inherit colors */
                                                    .editor-wrapper .ck-editor__editable p a,
                                                    .editor-wrapper .ck-content p a,
                                                    .editor-wrapper .ck-editor__editable div a,
                                                    .editor-wrapper .ck-content div a,
                                                    .editor-wrapper .ck-editor__editable span a,
                                                    .editor-wrapper .ck-content span a,
                                                    .editor-wrapper .ck-editor__editable li a,
                                                    .editor-wrapper .ck-content li a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Hover states */
                                                    .editor-wrapper .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-editor__editable * a:hover,
                                                    .editor-wrapper .ck-content * a:hover {
                                                        color: #0052a3 !important;
                                                    }
                                                    
                                                    /* Visited states */
                                                    .editor-wrapper .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-editor__editable * a:visited,
                                                    .editor-wrapper .ck-content * a:visited {
                                                        color: #0066cc !important;
                                                    }
                                                    
                                                    /* Final override for any remaining cases */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Additional aggressive selectors for dark text */
                                                    .editor-wrapper .ck-editor__editable a[data-link-color="blue"],
                                                    .editor-wrapper .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[data-link-color="blue"] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force override for any inherited colors from parent elements */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Override any CSS custom properties */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                `}
                                            </style>
                      <CKEditor
                        config={{
                          extraPlugins: [MyCustomUploadAdapterPlugin, MyCustomHeadingsPlugin], // Custom plugin
                          toolbar: {
                            items: [
                              'undo', 'redo',
                              '|',
                              'heading',
                              '|',
                              'bold',
                              'italic',
                              'strikethrough',
                              'underline',
                              // 'code',
                              'subscript', // Add Subscript
                              'superscript', // Optional
                              '|',
                              'alignment',
                              'link',
                              'bulletedList',
                              'numberedList',
                              'blockQuote',
                              '|',
                              'insertTable',
                              // 'tableColumn',
                              // 'tableRow',
                              // 'mergeTableCells',
                              '|',
                              'mediaEmbed',
                              'imageUpload',
                            ],
                          },
                        }}
                        editor={ClassicExtended}
                        data={registered_address}
                        onChange={(event: any, editor: any) => {
                          const data = editor.getData();
                          setregisteredAddress(data);
                          setValue("registered_address", data)
                        }}

                      />
                      {/* {errors.registered_address && (
                        <div className="mt-2 text-danger">
                          {typeof errors.registered_address.message === "string" &&
                            errors.registered_address.message}
                        </div>
                      )} */}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">

                  <div className="input-form lg:col-span-12">
                    <FormLabel className="flex flex-col w-full sm:flex-row">
                      Map Iframe
                    </FormLabel>
                    <div className="editor-wrapper">
                    <style>
                                                {`
                                                    /* Nuclear approach to force blue links in CKEditor */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a,
                                                    .editor-wrapper .ck-editor__editable[contenteditable="true"] a,
                                                    .editor-wrapper .ck-content[contenteditable="true"] a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                      .editor-wrapper .ck-content a,
                                                      .editor-wrapper .ck-content a * {
                                                        color: #0066cc !important;
                                                       text-decoration: underline !important;
                                                    }  
                                                    
                                                    /* Override any parent element colors */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force blue color for any link with href */
                                                    .editor-wrapper .ck-editor__editable a[href],
                                                    .editor-wrapper .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[href],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[href] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Target specific elements that might inherit colors */
                                                    .editor-wrapper .ck-editor__editable p a,
                                                    .editor-wrapper .ck-content p a,
                                                    .editor-wrapper .ck-editor__editable div a,
                                                    .editor-wrapper .ck-content div a,
                                                    .editor-wrapper .ck-editor__editable span a,
                                                    .editor-wrapper .ck-content span a,
                                                    .editor-wrapper .ck-editor__editable li a,
                                                    .editor-wrapper .ck-content li a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Hover states */
                                                    .editor-wrapper .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:hover,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:hover,
                                                    .editor-wrapper .ck-editor__editable * a:hover,
                                                    .editor-wrapper .ck-content * a:hover {
                                                        color: #0052a3 !important;
                                                    }
                                                    
                                                    /* Visited states */
                                                    .editor-wrapper .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a:visited,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a:visited,
                                                    .editor-wrapper .ck-editor__editable * a:visited,
                                                    .editor-wrapper .ck-content * a:visited {
                                                        color: #0066cc !important;
                                                    }
                                                    
                                                    /* Final override for any remaining cases */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Additional aggressive selectors for dark text */
                                                    .editor-wrapper .ck-editor__editable a[data-link-color="blue"],
                                                    .editor-wrapper .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a[data-link-color="blue"],
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a[data-link-color="blue"] {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Force override for any inherited colors from parent elements */
                                                    .editor-wrapper .ck-editor__editable * a,
                                                    .editor-wrapper .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content * a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable * a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                    
                                                    /* Override any CSS custom properties */
                                                    .editor-wrapper .ck-editor__editable a,
                                                    .editor-wrapper .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-content a,
                                                    .editor-wrapper .ck.ck-editor__main .ck-editor__editable a {
                                                        color: #0066cc !important;
                                                        text-decoration: underline !important;
                                                    }
                                                `}
                                            </style>
                      <CKEditor
                        config={{
                          extraPlugins: [MyCustomUploadAdapterPlugin, MyCustomHeadingsPlugin], // Custom plugin
                          toolbar: {
                            items: [
                              'undo', 'redo',
                              '|',
                              'heading',
                              '|',
                              'bold',
                              'italic',
                              'strikethrough',
                              'underline',
                              // 'code',
                              'subscript', // Add Subscript
                              'superscript', // Optional
                              '|',
                              'alignment',
                              'link',
                              'bulletedList',
                              'numberedList',
                              'blockQuote',
                              '|',
                              'insertTable',
                              // 'tableColumn',
                              // 'tableRow',
                              // 'mergeTableCells',
                              '|',
                              'mediaEmbed',
                              'imageUpload',
                            ],
                          },
                        }}
                        editor={ClassicExtended}
                        data={mapiframe}
                        onChange={(event: any, editor: any) => {
                          const data = editor.getData();
                          setMapiframe(data);
                          setValue("map_iframe", data)
                        }}

                      />
                      {/* {errors.map_iframe && (
                        <div className="mt-2 text-danger">
                          {typeof errors.map_iframe.message === "string" &&
                            errors.map_iframe.message}
                        </div>
                      )} */}
                    </div>
                  </div>



                </div>

                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="input-form lg:col-span-3">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Social Media Name
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>
                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Icon
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>
                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Link
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>
                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Status
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>

                  </div>
                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="input-form lg:col-span-3">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Facebook
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>

                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormInput
                      {...register("facebook_icon")}
                      id="validation-form-2"
                      type="text"
                      name="facebook_icon"
                      // className={clsx({
                      //   "border-danger": errors.facebook_icon,
                      // })}
                      placeholder="facebook icon "
                    />

                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormInput
                      {...register("facebook_link")}
                      id="validation-form-2"
                      type="text"
                      name="facebook_link"
                      // className={clsx({
                      //   "border-danger": errors.facebook_link,
                      // })}
                      placeholder="facebook Link"
                    />

                  </div>
                  <div className="input-form lg:col-span-3">
                    <div className="flex items-center">
                      <span className="mr-2">{isActiveFacebook ? "Active" : "Inactive"}</span>
                      <Switch
                        checked={isActiveFacebook}
                        onChange={(checked: boolean) => {
                          setIsActiveFacebook(checked);
                          setValue("facebook_is_active", checked)
                        }}
                        onColor="#0d65ff"
                        offColor="#cccccc"
                        onHandleColor="#ffffff"
                        offHandleColor="#ffffff"
                        handleDiameter={20}
                        uncheckedIcon={false}
                        checkedIcon={false}
                        height={20}
                        width={48}
                        className="react-switch"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="input-form lg:col-span-3">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Linkedin
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>

                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormInput
                      {...register("linkedin_icon")}
                      id="validation-form-2"
                      type="text"
                      name="linkedin_icon"
                      // className={clsx({
                      //   "border-danger": errors.linkedin_icon,
                      // })}
                      placeholder="Linkedin Icon"
                    />

                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormInput
                      {...register("linkedin_link")}
                      id="validation-form-2"
                      type="text"
                      name="linkedin_link"
                      // className={clsx({
                      //   "border-danger": errors.linkedin_link,
                      // })}
                      placeholder="linkedin url"
                    />

                  </div>
                  <div className="input-form lg:col-span-3">
                    <div className="flex items-center">
                      <span className="mr-2">{isActiveLinkedin ? "Active" : "Inactive"}</span>
                      <Switch
                        checked={isActiveLinkedin}
                        onChange={(checked: boolean) => {
                          setIsActiveLinkedin(checked);
                          setValue("linkedin_is_active", checked)
                        }}
                        onColor="#0d65ff"
                        offColor="#cccccc"
                        onHandleColor="#ffffff"
                        offHandleColor="#ffffff"
                        handleDiameter={20}
                        uncheckedIcon={false}
                        checkedIcon={false}
                        height={20}
                        width={48}
                        className="react-switch"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="input-form lg:col-span-3">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Twitter
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>

                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormInput
                      {...register("twitter_icon")}
                      id="validation-form-2"
                      type="text"
                      name="twitter_icon"
                      // className={clsx({
                      //   "border-danger": errors.twitter_icon,
                      // })}
                      placeholder="Twitter icon"
                    />

                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormInput
                      {...register("twitter_link")}
                      id="validation-form-2"
                      type="text"
                      name="twitter_link"
                      // className={clsx({
                      //   "border-danger": errors.twitter_link,
                      // })}
                      placeholder="Twitter url"
                    />

                  </div>
                  <div className="input-form lg:col-span-3">
                    <div className="flex items-center">
                      <span className="mr-2">{isActiveTwitter ? "Active" : "Inactive"}</span>
                      <Switch
                        checked={isActiveTwitter}
                        onChange={(checked: boolean) => {
                          setIsActiveTwitter(checked);
                          setValue("twitter_is_active", checked)
                        }}
                        onColor="#0d65ff"
                        offColor="#cccccc"
                        onHandleColor="#ffffff"
                        offHandleColor="#ffffff"
                        handleDiameter={20}
                        uncheckedIcon={false}
                        checkedIcon={false}
                        height={20}
                        width={48}
                        className="react-switch"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="input-form lg:col-span-3">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Instagram
                      {/* <span className="text-danger">*</span> */}
                    </FormLabel>

                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormInput
                      {...register("instagram_icon")}
                      id="validation-form-2"
                      type="text"
                      name="instagram_icon"
                      // className={clsx({
                      //   "border-danger": errors.instagram_icon,
                      // })}
                      placeholder="Instagram icon"
                    />

                  </div>
                  <div className="input-form lg:col-span-3">
                    <FormInput
                      {...register("instagram_link")}
                      id="validation-form-2"
                      type="text"
                      name="instagram_link"
                      // className={clsx({
                      //   "border-danger": errors.instagram_link,
                      // })}
                      placeholder="Instagram url"
                    />

                  </div>
                  <div className="input-form lg:col-span-3">
                    <div className="flex items-center">
                      <span className="mr-2">{isActiveInstagram ? "Active" : "Inactive"}</span>
                      <Switch
                        checked={isActiveInstagram}
                        onChange={(checked: boolean) => {
                          setIsActiveInstagram(checked)
                          setValue("instagram_is_active", checked)
                        }}
                        onColor="#0d65ff"
                        offColor="#cccccc"
                        onHandleColor="#ffffff"
                        offHandleColor="#ffffff"
                        handleDiameter={20}
                        uncheckedIcon={false}
                        checkedIcon={false}
                        height={20}
                        width={48}
                        className="react-switch"
                      />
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
