import {
  PreviewComponent,
  Preview,
  Source,
  Highlight,
} from "@/components/Base/PreviewComponent";
import {
  FormSwitch,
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
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AiFillCamera, AiFillDelete } from "react-icons/ai";
import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";
import "react-image-upload/dist/index.css";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";

interface FormData {
  name: string;
  slug: string;
  image?: any;
  description?: any;
}
interface FormEditData {
  name: string;
  slug: string,
  image: string;
  description: string;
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
  const [editorData, setEditorData] = useState<string>('');
  const location = useLocation();
  const journalClassificationEditData: FormEditData = location.state;
  const [previousImage, setPreviousImage] = useState<string | undefined>(
    undefined
  );
  const [slug, setSlug] = useState<string>("");

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const images = containerRef.current.querySelectorAll("img");
      images.forEach((img) => {
        img.setAttribute("crossorigin", "anonymous");
      });
    }
  }, [editorData]);

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .replace(/^-|-$/g, '');
  }

  const slugGenerate = (event: any) => {
    setSlug(slugify(event.target.value));
    setValue('slug', slug);
  }

  useEffect(() => {
    setPreviousImage(journalClassificationEditData.image_url);
    setEditorData(journalClassificationEditData.description)
  }, [])
  const schema = yup
    .object({
      name: yup.string().required('Journal name is required.').min(2, 'Journal name must be at leat 2 characters.'),
      image: yup.string().notRequired().default(""),
      is_active: yup.string().required('Status is required'),
      slug: yup.string().required('Slug is required'),
      description: yup.string().notRequired()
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
      name: journalClassificationEditData.name,
      slug: journalClassificationEditData.slug,
      image: journalClassificationEditData.image,
      description: journalClassificationEditData.description,
      is_active: journalClassificationEditData.is_active,
    },
  });

  const onSubmit = async (payload: FormData) => {
    const result = await trigger();
    if (result) {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/journalClassificationUpdate/${journalClassificationEditData.uuid}`, {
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
        navigate("/journalclassification");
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
    setValue('image', journalClassificationEditData.image)
  }

  return (
    <>


      {/* BEGIN: Form Validation */}
      <PreviewComponent className="intro-y box">

        <>
          <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium">
              Journal Classification Update
            </h2>
            <Link to="/journalclassification">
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
                      <FormLabel
                        htmlFor="validation-form-1"
                        className="flex flex-col w-full sm:flex-row"
                      >
                        Journal classification name<span className="text-danger">*</span>

                      </FormLabel>
                      <FormInput
                        {...register("name")}
                        id="validation-form-2"
                        type="text"
                        name="name"
                        onChange={slugGenerate}
                        className={clsx({
                          "border-danger": errors.name,
                        })}
                        placeholder="Enter classification name"
                      />


                      {errors.name && (
                        <div className="mt-2 text-danger">
                          {typeof errors.name.message === "string" &&
                            errors.name.message}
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
                        defaultValue={journalClassificationEditData.is_active ? "true" : "false"}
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
                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3" >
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

                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3" >
                      Previous Uploaded Image
                      <img src={previousImage} alt="Previous Image" height={100} width={100} crossOrigin="anonymous" />
                    </div>
                  </div>
                </div>
                <div className="col-span-12 mt-5">
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form lg:col-span-6">
                      <FormLabel
                        htmlFor="validation-form-1"
                        className="flex flex-col w-full sm:flex-row"
                      >
                        Slug<span className="text-danger">*</span>&nbsp;<small>(Auto generate)</small>

                      </FormLabel>
                      <FormInput
                        {...register("slug")}
                        id="validation-form-2"
                        type="text"
                        name="slug"
                        className={clsx({
                          "border-danger": errors.slug,
                        })}
                        placeholder="Enter Slug"
                      />


                      {errors.slug && (
                        <div className="mt-2 text-danger">
                          {typeof errors.slug.message === "string" &&
                            errors.slug.message}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-span-12 mt-5">
                  <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                    Description<span className="text-danger">*</span>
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
                      data={editorData}
                      onChange={(event: any, editor: any) => {
                        const data = editor.getData();
                        setEditorData(data);
                        setValue("description", data)
                      }}

                    />
                    {errors.description && (
                      <div className="mt-2 text-danger">
                        {typeof errors.description.message === "string" &&
                          errors.description.message}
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
