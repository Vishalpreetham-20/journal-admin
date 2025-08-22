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


interface FormData {
  page_menu_uuid: string,
  page_heading: string,
  page_heading_slug: string,
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keyword?: string | null;
  page_content: string,
  is_active: string,
}
interface FormEditData {
  page_menu_uuid: string,
  page_heading: string,
  page_heading_slug: string,
  meta_title: string,
  meta_description: string,
  meta_keyword: string,
  page_content: string,
  is_active: string,
  uuid: 1
}

interface PageData {
  uuid: string,
  menu: string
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
  const allPageEditData: FormEditData = location.state;

  console.log(allPageEditData, "aaaaaaa")
  const [pageContent, setPageContent] = useState<string>(allPageEditData?.page_content);
  const [pageHeadingSlug, setpageHeadingSlug] = useState(allPageEditData?.page_heading_slug);
  const [pagenameData, setPageNameData] = useState<PageData[]>([]);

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
    pageMenuList();
  }, [])

  const pageMenuList = async () => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE_URL}/admin/pagemenudropdown`, {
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
      setPageNameData(data.data)
    } catch (error: any) {
      toastFailed(error.message);
    }
  }



  const schema = yup
    .object({
      page_menu_uuid: yup.string().required("Page Name is required"),
      page_heading: yup.string().required("Page heading is required."),
      page_heading_slug: yup.string().required("Page heading slug required."),
      meta_title: yup.string().nullable(),
      meta_description: yup.string().nullable(),
      meta_keyword: yup.string().nullable(),
      page_content: yup.string().required("Page content is required."),
      is_active: yup.string().required("Status is required")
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
      page_menu_uuid: allPageEditData.page_menu_uuid,
      page_heading: allPageEditData.page_heading,
      page_heading_slug: allPageEditData.page_heading_slug,
      meta_title: allPageEditData.meta_title,
      meta_description: allPageEditData.meta_description,
      meta_keyword: allPageEditData.meta_keyword,
      page_content: allPageEditData.page_content,
      is_active: allPageEditData.is_active,
    },
  });


  const onSubmit = async (payload: FormData) => {
    const result = await trigger();
    if (result) {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/allPageUpdate/${allPageEditData.uuid}`, {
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
        navigate("/all-page");
      } catch (error: any) {
        toastFailed(error.message);
      }
    }
  };

  return (
    <>


      {/* BEGIN: Form Validation */}
      <PreviewComponent className="intro-y box">

        <>
          <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium">
              All Page Update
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
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form lg:col-span-6">
                      <FormLabel
                        htmlFor="validation-form-1"
                        className="flex flex-col w-full sm:flex-row"
                      >
                        Select Page<span className="text-danger mr-5">*</span>
                        <a href="/page-menu-add" target="_blank" rel="noopener noreferrer">
                          <span style={{ color: "#0d65ff", fontSize: 10, cursor: "pointer" }}>
                            + Page Menu &gt;&gt;
                          </span>
                        </a>
                        <div className="flex items-center" onClick={pageMenuList}>
                          <span className="bg-amber-400 p-1 rounded cursor-pointer">
                            <Lucide icon="RefreshCw" />
                          </span>
                        </div>
                      </FormLabel>
                      <FormSelect
                        {...register("page_menu_uuid")}
                        formSelectSize="sm"
                        className={clsx({
                          "sm": "mt-2 mr-2",
                          "border-danger": errors.page_menu_uuid,
                        })}
                        defaultValue={allPageEditData?.page_menu_uuid}
                        aria-label=".form-select-lg example"
                        id="validation-form-1"
                        onChange={(event) => {
                          setValue("page_menu_uuid", event.target.value);
                        }}
                      >
                        <option>Select Page</option>
                        {pagenameData.map((item) => (
                          <option
                            key={item.uuid}
                            value={item.uuid}
                            selected={allPageEditData.page_menu_uuid === item.uuid}
                          >{item.menu}</option>
                        ))}
                      </FormSelect>

                      {errors.page_menu_uuid && (
                        <div className="mt-2 text-danger">
                          {typeof errors.page_menu_uuid.message === "string" &&
                            errors.page_menu_uuid.message}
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
                        Page Heading<span className="text-danger">*</span>

                      </FormLabel>
                      <FormInput
                        {...register("page_heading")}
                        id="validation-form-2"
                        type="text"
                        onChange={(event) => {
                          let value = event.target.value.toLowerCase()
                            .trim()
                            .replace(/[^a-z0-9\s-]/g, '')
                            .replace(/\s+/g, '-')
                            .replace(/-+/g, '-')
                          setpageHeadingSlug(value);
                          setValue("page_heading_slug", value)
                        }}
                        name="page_heading"
                        className={clsx({
                          "border-danger": errors.page_heading,
                        })}
                        placeholder="Enter Page Heading Name"
                      />
                      {errors.page_heading && (
                        <div className="mt-2 text-danger">
                          {typeof errors.page_heading.message === "string" &&
                            errors.page_heading.message}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form">
                      <FormLabel
                        htmlFor="validation-form-2"
                        className="flex flex-col w-full sm:flex-row"
                      >
                        Page Heading Slug<span className="text-danger">*</span>
                        &nbsp;<small>(Auto generate)</small>
                      </FormLabel>
                      <FormInput
                        {...register("page_heading_slug")}
                        id="validation-form-2"
                        type="text"
                        value={pageHeadingSlug}
                        name="page_heading_slug"
                        className={clsx({
                          "border-danger": errors.page_heading_slug,
                        })}
                        placeholder="Enter Page Heading Slug"
                        readOnly
                      />
                      {errors.page_heading_slug && (
                        <div className="mt-2 text-danger">
                          {typeof errors.page_heading_slug.message === "string" &&
                            errors.page_heading_slug.message}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form">
                      <FormLabel
                        htmlFor="validation-form-2"
                        className="flex flex-col w-full sm:flex-row"
                      >
                        Meta Title

                      </FormLabel>
                      <FormInput
                        {...register("meta_title")}
                        id="validation-form-2"
                        type="text"
                        name="meta_title"
                        // className={clsx({
                        //   "border-danger": errors.meta_title,
                        // })}
                        placeholder="Meta title"
                      />
                      {/* {errors.meta_title && (
                        <div className="mt-2 text-danger">
                          {typeof errors.meta_title.message === "string" &&
                            errors.meta_title.message}
                        </div>
                      )} */}
                    </div>
                  </div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form">
                      <FormLabel
                        htmlFor="validation-form-2"
                        className="flex flex-col w-full sm:flex-row"
                      >
                        Meta Discription

                      </FormLabel>
                      <FormInput
                        {...register("meta_description")}
                        id="validation-form-2"
                        type="text"
                        name="meta_description"
                        // className={clsx({
                        //   "border-danger": errors.meta_description,
                        // })}
                        placeholder="Meta Description"
                      />
                      {/* {errors.meta_description && (
                        <div className="mt-2 text-danger">
                          {typeof errors.meta_description.message === "string" &&
                            errors.meta_description.message}
                        </div>
                      )} */}
                    </div>
                  </div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form">
                      <FormLabel
                        htmlFor="validation-form-2"
                        className="flex flex-col w-full sm:flex-row"
                      >
                        Meta Keyword

                      </FormLabel>
                      <FormInput
                        {...register("meta_keyword")}
                        id="validation-form-2"
                        type="text"
                        name="meta_keyword"
                        // className={clsx({
                        //   "border-danger": errors.meta_keyword,
                        // })}
                        placeholder="Meta Keyword"
                      />
                      {/* {errors.meta_keyword && (
                        <div className="mt-2 text-danger">
                          {typeof errors.meta_keyword.message === "string" &&
                            errors.meta_keyword.message}
                        </div>
                      )} */}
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
                        defaultValue={allPageEditData.is_active ? "true" : "false"}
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
                <div className="col-span-12 mt-5">
                  <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                    Page Content<span className="text-danger">*</span>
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

                      editor={ClassicExtended}
                      data={pageContent}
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
                      onChange={(event: any, editor: any) => {
                        const data = editor.getData();
                        setPageContent(data);
                        setValue("page_content", data)
                      }}

                    />
                    {errors.page_content && (
                      <div className="mt-2 text-danger">
                        {typeof errors.page_content.message === "string" &&
                          errors.page_content.message}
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
