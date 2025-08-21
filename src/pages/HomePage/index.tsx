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
import { CKEditor, CKEditorProps } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";
import ImageUploader, { FileObjectType as FileUploaderProps } from "react-image-upload";

import "react-image-upload/dist/index.css";

interface FormData {
  banner_image?: any,
  about_text: any
}
interface FormEditData {
  banner_image: any,
  about_text: any,
  image_url: any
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

  const [pageContent, setPageContent] = useState<string>('');
  const [homePageEditData, setHomePageEditData] = useState<FormEditData[]>([{ banner_image: null, about_text: "", image_url: "" }]);
  const [previousImage, setPreviousImage] = useState<string | undefined>(
    undefined
  );
  const [update, setUpdate] = useState(9);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const images = containerRef.current.querySelectorAll("img");
      images.forEach((img) => {
        img.setAttribute("crossorigin", "anonymous");
      });
    }
  }, [pageContent]);

  useEffect(() => {
    const PageData = (async () => {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/homepageData`, {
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
        //   console.log(`DATA : ${data.data}`)
        setHomePageEditData(data.data)
        if (data.data.length > 0) {
          setPageContent(data?.data[0]?.about_text);
          // setValue('banner_image',data.data[0]?.banner_image);
          setPreviousImage(data?.data[0]?.image_url);
        }
      } catch (error: any) {
        toastFailed(error.message);
      }
    })
    PageData();
  }, [update])

  const schema = yup
    .object({
      banner_image: yup.string().notRequired(),
      about_text: yup.string().required("About is required.")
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
      banner_image: homePageEditData[0]?.banner_image,
      about_text: homePageEditData[0]?.about_text
    },
  });


  const onSubmit = async (payload: FormData) => {
    const result = await trigger();
    if (payload.banner_image === null) {
      payload.banner_image = ""
    }
    if (result) {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/updateHomePage`, {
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
        setUpdate(Math.random());
        toastSuccess(data?.message);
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
      setValue('banner_image', data?.data?.image?.filename)
      toastSuccess(data?.message);

    } catch (error: any) {
      toastFailed(error.message);
    }
  }
  function runAfterImageDelete(file: FileUploaderProps) {
    console.log({ onDele: file });
    setValue('banner_image', '')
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
          <div className="p-5" ref={containerRef}>
            <Preview>
              {/* BEGIN: Validation Form */}
              <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-12 gap-6 mt-5">

                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3" >
                      <h1>Update Banner Image here</h1>
                      <ImageUploader
                        onFileAdded={(img) => getImageFileObject(img)}
                        onFileRemoved={(img) => runAfterImageDelete(img)}
                      />
                      {errors.banner_image && (
                        <div className="mt-2 text-danger">
                          {typeof errors.banner_image.message === "string" &&
                            errors.banner_image.message}
                        </div>
                      )}

                    </div>
                  </div>

                  <div className="col-span-12 intro-y lg:col-span-3">
                    <div className="input-form lg:col-span-3" >
                      Previous Uploaded Banner Image
                      <img src={previousImage} alt="Previous Image" height={100} width={100} crossOrigin="anonymous" />
                    </div>
                  </div>



                </div>
                <div className="col-span-12 mt-5">
                  <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                    About Text<span className="text-danger">*</span>
                  </FormLabel>
                  <div className="editor-wrapper">
                    {/* <CKEditor
                      config={{
                        extraPlugins: [MyCustomUploadAdapterPlugin],
                        toolbar: {
                          items: [
                              'undo', 'redo',
                              '|',
                              'heading',
                              '|',
                              'fontfamily', 'fontsize', 'fontColor', 'fontBackgroundColor',
                              '|',
                              'bold', 'italic', 'strikethrough', 'subscript', 'superscript', 'code',
                              '|',
                              'link', 'uploadImage', 'blockQuote', 'codeBlock',
                              '|',
                              'alignment',
                              '|',
                              'bulletedList', 'numberedList', 'todoList', 'outdent', 'indent'
                          ],
                          shouldNotGroupWhenFull: true
                      }
                      
                      }}
                      editor={ClassicExtended}
                      data={pageContent || ''}
                      onChange={(event: any, editor: any) => {
                        const data = editor.getData();
                        setPageContent(data);
                        setValue("about_text", data)
                      }}
                    /> */}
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
                      data={pageContent || ''}

                      onChange={(event: any, editor: any) => {
                        const data = editor.getData();
                        setPageContent(data);
                        setValue('about_text', data);
                      }}
                    />


                    {errors.about_text && (
                      <div className="mt-2 text-danger">
                        {typeof errors.about_text.message === "string" &&
                          errors.about_text.message}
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
