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
import { Link, useNavigate, useLocation } from "react-router-dom";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import { useState, useEffect, useRef } from "react";
import "@/styles/custom.css";
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicExtended from "ckeditor5-build-classic-extended";

interface ArticleHeadingInterface {
  _id: string;
  heading: string;
  uuid: string;
}

interface FormData {
  article_uuid?: string;
  heading_uuid?: string;
  content: string;
  sort_order?: number;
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
              console.log("Image upload URL:", data.url);
              resolve({
                default: data.url,
              });
            })
            .catch((error) => {
              reject(error);
            });
        });
      });
  }

  abort() { }
}

// Custom Headings Plugin
function MyCustomHeadingsPlugin(editor: { config: { set: (arg0: string, arg1: any) => void; }; }) {
  const headingOptions = [
    { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
    { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
    { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
    { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' },
  ];
  editor.config.set('heading.options', headingOptions);
}

// Custom Link Styling Plugin - Comprehensive approach for external compatibility
function MyCustomLinkStylingPlugin(editor: any) {
    // Listen for when links are added to the model
    editor.model.document.on('change:data', () => {
        // Use setTimeout to ensure DOM is updated
        setTimeout(() => {
            const editorElement = document.querySelector('.ck-editor__editable');
            if (editorElement) {
                const links = editorElement.querySelectorAll('a');
                links.forEach((link: HTMLElement) => {
                    // Clean existing inline styles that might conflict
                    const existingStyle = link.getAttribute('style') || '';
                    const cleanedStyle = existingStyle
                        .split(';')
                        .filter(rule => {
                            const property = rule.split(':')[0]?.trim().toLowerCase();
                            return !['color', 'text-decoration', 'text-decoration-color', 'text-decoration-thickness', 'text-decoration-style'].includes(property);
                        })
                        .join(';');
                    
                    // Create a comprehensive style string that will override any external CSS
                    const linkStyleString = `
                        color: #0066cc !important;
                        text-decoration: underline !important;
                        text-decoration-color: #0066cc !important;
                        text-decoration-thickness: 1px !important;
                        text-decoration-style: solid !important;
                        font-weight: inherit !important;
                        font-style: inherit !important;
                        background-color: transparent !important;
                        border: none !important;
                        outline: none !important;
                    `.replace(/\s+/g, ' ').trim();
                    
                    // Combine cleaned existing styles with our link styles
                    const finalStyleString = cleanedStyle ? `${cleanedStyle}; ${linkStyleString}` : linkStyleString;
                    
                    // Set the comprehensive style attribute
                    link.setAttribute('style', finalStyleString);
                    
                    // Add multiple CSS classes for maximum compatibility
                    link.classList.add('ck-link-blue', 'ck-external-link', 'ck-forced-blue');
                    
                    // Add multiple data attributes for additional targeting
                    link.setAttribute('data-link-color', 'blue');
                    link.setAttribute('data-force-blue', 'true');
                    link.setAttribute('data-external-link', 'true');
                    
                    // Add a unique identifier for this link
                    link.setAttribute('data-ck-link-id', `link-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
                });
            }
        }, 10);
    });
}

function Main() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const encodedData = queryParams.get('data');
  const [editorData, setEditorData] = useState<string>('');
  const [articleHeadingData, setArticleHeadingData] = useState<ArticleHeadingInterface[]>([]);
  const [journalUUID, setJournalUUID] = useState<string>("");
  const [articleUUID, setArticleUUID] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);



  // Force link colors after editor loads and add inline styles for external display
  // This ensures links appear blue both in the editor and when saved content is displayed elsewhere
  useEffect(() => {
    const forceLinkColors = () => {
      const editorElement = containerRef.current?.querySelector('.ck-editor__editable');
      if (editorElement) {
        const links = editorElement.querySelectorAll('a');
        links.forEach((link) => {
          const linkElement = link as HTMLElement;
          
          // Clean existing inline styles that might conflict
          const existingStyle = linkElement.getAttribute('style') || '';
          const cleanedStyle = existingStyle
            .split(';')
            .filter(rule => {
              const property = rule.split(':')[0]?.trim().toLowerCase();
              return !['color', 'text-decoration', 'text-decoration-color', 'text-decoration-thickness', 'text-decoration-style'].includes(property);
            })
            .join(';');
          
          // Create a comprehensive style string that will override any external CSS
          const linkStyleString = `
            color: #0066cc !important;
            text-decoration: underline !important;
            text-decoration-color: #0066cc !important;
            text-decoration-thickness: 1px !important;
            text-decoration-style: solid !important;
            font-weight: inherit !important;
            font-style: inherit !important;
            background-color: transparent !important;
            border: none !important;
            outline: none !important;
          `.replace(/\s+/g, ' ').trim();
          
          // Combine cleaned existing styles with our link styles
          const finalStyleString = cleanedStyle ? `${cleanedStyle}; ${linkStyleString}` : linkStyleString;
          
          // Set the comprehensive style attribute
          linkElement.setAttribute('style', finalStyleString);
          
          // Add multiple CSS classes for maximum compatibility
          linkElement.classList.add('ck-link-blue', 'ck-external-link', 'ck-forced-blue');
          
          // Add multiple data attributes for additional targeting
          linkElement.setAttribute('data-link-color', 'blue');
          linkElement.setAttribute('data-force-blue', 'true');
          linkElement.setAttribute('data-external-link', 'true');
          
          // Add a unique identifier for this link
          linkElement.setAttribute('data-ck-link-id', `link-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
        });
      }
    };

    // Run immediately and after a short delay to ensure editor is loaded
    forceLinkColors();
    const timer = setTimeout(forceLinkColors, 100);
    const timer2 = setTimeout(forceLinkColors, 500); // Additional check
    
    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, [editorData]);
  // Extract UUIDs from encodedData or state
  useEffect(() => {
    let finalJournalUUID = "";
    let finalArticleUUID = "";

    // Try encodedData first
    if (encodedData) {
      try {
        const decodedData = atob(decodeURIComponent(encodedData));
        const data = JSON.parse(decodedData);
        finalJournalUUID = data.journal_uuid || "";
        finalArticleUUID = data.article_uuid || "";
        console.log("FullTextAdd - UUIDs from encodedData:", { finalJournalUUID, finalArticleUUID });
      } catch (error) {
        console.error("FullTextAdd - Failed to parse encodedData:", error);
      }
    }

    // Fallback to location.state
    if (!finalJournalUUID || !finalArticleUUID) {
      const { journal_uuid = "", article_uuid = "" } = location.state || {};
      finalJournalUUID = journal_uuid || finalJournalUUID;
      finalArticleUUID = article_uuid || finalArticleUUID;
      console.log("FullTextAdd - UUIDs from location.state:", { journal_uuid, article_uuid });
    }

    if (!finalJournalUUID || !finalArticleUUID) {
      console.warn("FullTextAdd - Missing journal_uuid or article_uuid");
      toastFailed("Missing journal or article information. Please select a journal.");
      navigate("/full-text");
    } else {
      setJournalUUID(finalJournalUUID);
      setArticleUUID(finalArticleUUID);
    }
  }, [encodedData, location.state, navigate]);

  // Fetch headings for dropdown
  useEffect(() => {
    if (journalUUID) {
      const journalList = async () => {
        try {
          const accessToken = localStorage.getItem('accessToken');
          console.log("FullTextAdd - Calling FullTextHeadingDropdownList with journal_uuid:", journalUUID);
          const response = await fetch(`${API_BASE_URL}/admin/FullTextHeadingDropdownList/${journalUUID}`, {
            method: 'GET',
            headers: {
              'authorization': `Bearer ${accessToken}`
            }
          });

          if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(JSON.parse(errorMessage).message || "Failed to fetch headings");
          }
          const data = await response.json();
          console.log("FullTextAdd - FullTextHeadingDropdownList response:", data);
          setArticleHeadingData(data?.data || []);
        } catch (error: any) {
          console.error("FullTextAdd - FullTextHeadingDropdownList error:", error);
          toastFailed(error.message);
        }
      };
      journalList();
    } else {
      console.warn("FullTextAdd - Skipping FullTextHeadingDropdownList API call: journalUUID is missing");
    }
  }, [journalUUID]);

  // Handle image crossorigin
  useEffect(() => {
    if (containerRef.current) {
      const images = containerRef.current.querySelectorAll("img");
      images.forEach((img) => {
        img.setAttribute("crossorigin", "anonymous");
      });
    }
  }, [editorData]);

  const schema = yup
    .object({
      heading_uuid: yup.string().required('Heading is required'),
      content: yup.string().required('Content is required'),
      sort_order: yup.number()
        .transform((value) => (Number.isNaN(value) ? null : value))
        .nullable()
        .required('Sort Order is required')
        .min(0, 'Sort Order must be greater than or equal to 0'),
    })
    .required();

  const {
    register,
    handleSubmit,
    trigger,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schema),
  });

  // Function to process content and ensure links have proper styling
  const processContentForSaving = (content: string): string => {
    // Create a temporary div to parse the HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    
    // Find all links and add inline styles
    const links = tempDiv.querySelectorAll('a');
    links.forEach((link) => {
      const linkElement = link as HTMLElement;
      
      // Clean existing inline styles that might conflict
      const existingStyle = linkElement.getAttribute('style') || '';
      const cleanedStyle = existingStyle
        .split(';')
        .filter(rule => {
          const property = rule.split(':')[0]?.trim().toLowerCase();
          return !['color', 'text-decoration', 'text-decoration-color', 'text-decoration-thickness', 'text-decoration-style'].includes(property);
        })
        .join(';');
      
      // Create a comprehensive style string that will override any external CSS
      const linkStyleString = `
        color: #0066cc !important;
        text-decoration: underline !important;
        text-decoration-color: #0066cc !important;
        text-decoration-thickness: 1px !important;
        text-decoration-style: solid !important;
        font-weight: inherit !important;
        font-style: inherit !important;
        background-color: transparent !important;
        border: none !important;
        outline: none !important;
      `.replace(/\s+/g, ' ').trim();
      
      // Combine cleaned existing styles with our link styles
      const finalStyleString = cleanedStyle ? `${cleanedStyle}; ${linkStyleString}` : linkStyleString;
      
      // Set the comprehensive style attribute
      linkElement.setAttribute('style', finalStyleString);
      
      // Add multiple CSS classes for maximum compatibility
      linkElement.classList.add('ck-link-blue', 'ck-external-link', 'ck-forced-blue');
      
      // Add multiple data attributes for additional targeting
      linkElement.setAttribute('data-link-color', 'blue');
      linkElement.setAttribute('data-force-blue', 'true');
      linkElement.setAttribute('data-external-link', 'true');
      
      // Add a unique identifier for this link
      linkElement.setAttribute('data-ck-link-id', `link-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
    });
    
    return tempDiv.innerHTML;
  };

  const onSubmit = async (payload: FormData) => {
    const result = await trigger();
    payload.article_uuid = articleUUID;
    if (result) {
      try {
        // Process the content to ensure links have proper styling
        let processedContent = processContentForSaving(payload.content);
        
        // Additional processing to ensure styles are preserved with comprehensive override
        processedContent = processedContent.replace(
          /<a([^>]*)>/g,
          (match, attributes) => {
            // Clean existing style attributes that might conflict
            const cleanedAttributes = attributes.replace(
              /style\s*=\s*["'][^"']*["']/g,
              ''
            ).replace(
              /class\s*=\s*["'][^"']*["']/g,
              ''
            );
            
            // Create comprehensive style and class attributes
            const comprehensiveStyle = 'style="color: #0066cc !important; text-decoration: underline !important; text-decoration-color: #0066cc !important; text-decoration-thickness: 1px !important; text-decoration-style: solid !important; font-weight: inherit !important; font-style: inherit !important; background-color: transparent !important; border: none !important; outline: none !important;"';
            const comprehensiveClass = 'class="ck-link-blue ck-external-link ck-forced-blue"';
            const dataAttributes = 'data-link-color="blue" data-force-blue="true" data-external-link="true"';
            
            return `<a${cleanedAttributes} ${comprehensiveStyle} ${comprehensiveClass} ${dataAttributes}>`;
          }
        );
        
        payload.content = processedContent;
        
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/FullTextAdd`, {
          method: 'POST',
          body: JSON.stringify(payload),
          headers: {
            'Content-Type': 'application/json',
            'authorization': `Bearer ${accessToken}`
          }
        });
        if (!response.ok) {
          const errorMessage = await response.text();
          throw new Error(JSON.parse(errorMessage).message || "Failed to add content");
        }
        const data = await response.json();
        toastSuccess(data?.message);
        reset();
        setEditorData('');
        const dataToEncode = { journal_uuid: journalUUID, article_uuid: articleUUID };
        const encoded = encodeURIComponent(btoa(JSON.stringify(dataToEncode)));
        console.log("FullTextAdd - Navigating to FullText with:", { journalUUID, articleUUID, encoded });
        navigate(`/full-text?data=${encoded}`, { state: { journal_uuid: journalUUID, article_uuid: articleUUID } });
      } catch (error: any) {
        console.error("FullTextAdd - Submit error:", error);
        toastFailed(error.message);
      }
    }
  };

  return (
    <>
      <PreviewComponent className="intro-y box">
        <>
          <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium">Fulltext Add</h2>
            <Link
              to={`/full-text?data=${encodeURIComponent(btoa(JSON.stringify({ journal_uuid: journalUUID, article_uuid: articleUUID })))}`}
              state={{ journal_uuid: journalUUID, article_uuid: articleUUID }}
            >
              <Button variant="primary">
                Add Content <Lucide icon="CornerUpLeft" />
              </Button>
            </Link>
          </div>
          <div className="p-5" ref={containerRef}>
            <Preview>
              <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form lg:col-span-6">
                      <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                        Heading <span className="text-danger">*</span>
                      </FormLabel>
                      <FormSelect
                        {...register("heading_uuid")}
                        formSelectSize="sm"
                        className={clsx({ "sm": "mt-2 mr-2", "border-danger": errors.heading_uuid })}
                        aria-label=".form-select-lg example"
                        id="validation-form-1"
                        onChange={(event) => setValue("heading_uuid", event.target.value)}
                      >
                        <option value="">Select Heading</option>
                        {articleHeadingData.map((item) => (
                          <option key={item.uuid} value={item.uuid}>{item.heading}</option>
                        ))}
                      </FormSelect>
                      {errors.heading_uuid && (
                        <div className="mt-2 text-danger">{errors.heading_uuid.message}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <div className="input-form lg:col-span-6">
                      <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                        Sort Order <span className="text-danger">*</span>
                      </FormLabel>
                      <FormInput
                        {...register("sort_order")}
                        id="sort_order"
                        type="number"
                        name="sort_order"
                        className={clsx({ "border-danger": errors.sort_order })}
                        placeholder=""
                      />
                      {errors.sort_order && (
                        <div className="mt-2 text-danger">{errors.sort_order.message}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-span-12 mt-5">
                    <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                      Content <span className="text-danger">*</span>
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
                                                          .editor-wrapper .ck-content a,
                                                      .editor-wrapper .ck-content a * {
                                                        color: #0066cc !important;
                                                       text-decoration: underline !important;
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
                          extraPlugins: [MyCustomUploadAdapterPlugin, MyCustomHeadingsPlugin, MyCustomLinkStylingPlugin],
                          toolbar: {
                            items: [
                              'undo', 'redo', '|', 'heading', '|', 'bold', 'italic', 'strikethrough', 'underline',
                              'subscript', 'superscript', '|', 'alignment', 'link', 'bulletedList', 'numberedList',
                              'blockQuote', '|', 'insertTable', 'mediaEmbed', 'imageUpload',
                            ],
                          },
                        }}
                        editor={ClassicExtended}
                        data={editorData}
                        onChange={(event: any, editor: any) => {
                          const data = editor.getData();
                          setEditorData(data);
                          setValue("content", data);
                        }}
                      />
                      {errors.content && (
                        <div className="mt-2 text-danger">{errors.content.message}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="col-span-12 intro-y lg:col-span-6"></div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <Button variant="primary" type="submit" className="mt-5">Submit</Button>
                  </div>
                </div>
              </form>
            </Preview>
          </div>
        </>
      </PreviewComponent>
    </>
  );
}

export default Main;