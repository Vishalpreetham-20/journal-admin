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
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
import "react-image-upload/dist/index.css";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";


interface FormData {
  board_type: string,
  name: string;
  // image: string;
  // about: string;
  // biography: string;
  // research_interest: string;
}


interface FormEditData {
  board_type: string,
  name: string;
  about: string;
  biography: string;
  research_interest: string;
  image: string;
  image_url: string;
  is_active: string;
  uuid: string;
}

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
  const navigate = useNavigate();
  const location = useLocation();
  const [aboutData, setAboutData] = useState<string>('');
  const [biographyData, setBiographyData] = useState<string>('');
  const [researchInterestData, setResearchInterestData] = useState<string>('');
  const editorialBoardEditData: FormEditData = location.state;
  const [previousImage, setPreviousImage] = useState<string | undefined>(
    undefined
  );

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const images = containerRef.current.querySelectorAll("img");
      images.forEach((img) => {
        img.setAttribute("crossorigin", "anonymous");
      });
    }
  }, [aboutData, biographyData, researchInterestData]);

  useEffect(() => {
    setPreviousImage(editorialBoardEditData.image_url);
    setAboutData(editorialBoardEditData.about)
    setBiographyData(editorialBoardEditData.biography)
    setResearchInterestData(editorialBoardEditData.research_interest)
  }, [])

  const schema = yup
    .object({
      board_type: yup.string().required('Board Type is required'),
      name: yup.string().required("Name is required.").min(2),
      image: yup.string().notRequired(),
      about: yup.string().notRequired(),
      biography: yup.string().notRequired(),
      research_interest: yup.string().notRequired(),
      is_active: yup.string().notRequired()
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
      board_type: editorialBoardEditData.board_type,
      name: editorialBoardEditData.name,
      about: editorialBoardEditData.about,
      biography: editorialBoardEditData.biography,
      research_interest: editorialBoardEditData.research_interest,
      image: editorialBoardEditData.image,
      is_active: editorialBoardEditData.is_active,
    },
  });

  const onSubmit = async (payload: FormData) => {
    const result = await trigger();
    if (result) {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/editorialBoardUpdate/${editorialBoardEditData.uuid}`, {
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
        navigate("/EditorialBoard");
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
      setValue('image', data?.data?.image?.filename)
      toastSuccess(data?.message);

    } catch (error: any) {
      toastFailed(error.message);
    }
  }
  function runAfterImageDelete(file: FileUploaderProps) {
    console.log({ onDele: file });
    setValue('image', '')
  }

  return (
    <>


      {/* BEGIN: Form Validation */}
      <PreviewComponent className="intro-y box">

        <>
          <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium">
              Editorial Board Update
            </h2>
            <Link to="/EditorialBoard">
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
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form lg:col-span-6">
                      <h1 className="mb-2">Editorial Board Type<span className="text-danger">*</span></h1>
                      <FormSelect
                        className="w-full !box sm:mt-0"
                        defaultValue={editorialBoardEditData.board_type}
                        onChange={(event) => { setValue("board_type", event.target.value) }}
                      >
                        <option>Select Type</option>
                        <option value="editorial">Editor</option>
                        <option value="reviewer">Reviewer</option>
                      </FormSelect>
                    </div>
                  </div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form">
                      <FormLabel
                        htmlFor="validation-form-2"
                        className="flex flex-col w-full sm:flex-row"
                      >
                        Name<span className="text-danger">*</span>

                      </FormLabel>
                      <FormInput
                        {...register("name")}
                        id="validation-form-2"
                        type="text"
                        name="name"
                        className={clsx({
                          "border-danger": errors.name,
                        })}
                        placeholder="Enter Name"
                      />
                      {errors.name && (
                        <div className="mt-2 text-danger">
                          {typeof errors.name.message === "string" &&
                            errors.name.message}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3">
                      <h1>Upload image here</h1>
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
                      <img src={previousImage} alt="Previous Image" height={100} width={100} crossOrigin="anonymous" />
                    </div>
                  </div>
                  <div className="col-span-12 mt-5">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      About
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
                        data={aboutData}
                        onChange={(event: any, editor: any) => {
                          const data = editor.getData();
                          setAboutData(data);
                          setValue("about", data)
                        }}

                      />
                      {errors.about && (
                        <div className="mt-2 text-danger">
                          {typeof errors.about.message === "string" &&
                            errors.about.message}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-span-12 mt-5">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Boiography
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
                        data={biographyData}
                        onChange={(event: any, editor: any) => {
                          const data = editor.getData();
                          setBiographyData(data);
                          setValue("biography", data)
                        }}

                      />
                      {errors.biography && (
                        <div className="mt-2 text-danger">
                          {typeof errors.biography.message === "string" &&
                            errors.biography.message}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-span-12 mt-5">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Research Interest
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
                        data={researchInterestData}
                        onChange={(event: any, editor: any) => {
                          const data = editor.getData();
                          setResearchInterestData(data);
                          setValue("research_interest", data)
                        }}

                      />
                      {errors.research_interest && (
                        <div className="mt-2 text-danger">
                          {typeof errors.research_interest.message === "string" &&
                            errors.research_interest.message}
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
                        Status
                      </FormLabel>

                      <FormSelect
                        {...register("is_active")}
                        className="w-full mt-3 !box sm:mt-0"
                        defaultValue={editorialBoardEditData.is_active ? "true" : "false"}
                        onChange={(event) => { setValue("is_active", event.target.value) }}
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
