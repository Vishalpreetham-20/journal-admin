import { useState } from "react";
import {
  PreviewComponent,
  Preview,
} from "@/components/Base/PreviewComponent";
import {
  FormLabel,
  FormInput,
} from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";


interface FormData {
  pdf: string;

}

interface ArticleData {
  uuid: string;
  journal_uuid: string;
  article_title: string;
}

function Main() {
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location, "lcnn")
  
  // Try to get data from location.state first, then from localStorage
  let articleData: ArticleData;
  
  if (location.state) {
    articleData = location.state as ArticleData;
  } else {
    // Try to get from localStorage (for new tab scenarios)
    const storedData = localStorage.getItem("upload-pdf-state");
    if (storedData) {
             try {
         articleData = JSON.parse(storedData) as ArticleData;
         // Clean up localStorage after retrieving
         localStorage.removeItem("upload-pdf-state");
       } catch (error) {
        console.error("Error parsing stored data:", error);
        return (
          <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium" style={{ color: "red" }}>
              Invalid data. Please go back and try again.
            </h2>
            <Button variant="primary" onClick={() => window.close()}>
              <Lucide icon="CornerUpLeft" />
            </Button>
          </div>
        );
      }
    } else {
      return (
        <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
          <h2 className="mr-auto text-base font-medium" style={{ color: "red" }}>
            No data available. Please go back and try again.
          </h2>
          <Button variant="primary" onClick={() => window.close()}>
            <Lucide icon="CornerUpLeft" />
          </Button>
        </div>
      );
    }
  }
  
  const [journalId, setJournalId] = useState(articleData.uuid);
  const [journalUUID, setJournalUUID] = useState(articleData.journal_uuid);
  const [uploadFileName, setUploadFileName] = useState("No File Choosen");
  console.log(uploadFileName, 'cghsvcghsvdc');

  const [file, setFile] = useState(false)

  const schema = yup
    .object({
      pdf: yup.string().required()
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
  });

  const onSubmit = async (payload: FormData) => {
    const result = await trigger();
    if (result) {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/Article/updatePdf/${journalId}`, {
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
        navigate("/article-list");
      } catch (error: any) {
        toastFailed(error.message);
      }
    }
  };

  async function handleFileChange(event: any) {
    try {
      const accessToken = localStorage.getItem('accessToken');
      if (!accessToken) {
        throw new Error('No access token found.');
      }

      const file = event.target.files[0];
      if (!file) {
        throw new Error('No file selected.');
      }


      const formData = new FormData();
      formData.append('name', articleData?.article_title);
      formData.append('file', file);


      const response = await fetch(`${API_BASE_URL}/upload/image`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          // Note: FormData automatically sets the correct Content-Type header
        }
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        const parsedError = JSON.parse(errorMessage);
        throw new Error(parsedError.message || 'Upload failed');
      }

      const data = await response.json();
      console.log(data, "dttaa")
      setValue('pdf', data?.data?.image?.filename);
      setUploadFileName(data?.data?.image?.filename)
      toastSuccess(data?.message || 'Upload successful');
      setTimeout(() => {
        setFile(true);
      }, 1000)
    } catch (error: any) {
      toastFailed(error.message || 'An unexpected error occurred');
    }
  }

  // const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = event.target.files?.[0];
  //   if (file) {
  //     getImageFileObject(file);
  //   }
  // };

  return (
    <>


      {/* BEGIN: Form Validation */}
      <PreviewComponent className="intro-y box">

        <>
          <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium">
              Article Upload Pdf
            </h2>
            {/* <Link to="/article-preview" state={journalId}> */}
            <a href={`/article-preview?journalUUID=${encodeURIComponent(btoa(journalUUID))}`} rel="noopener noreferrer">
              <Button variant="primary">
                <Lucide icon="CornerUpLeft" />
              </Button>
            </a>
            {/* </Link> */}
          </div>
          <div className="p-5">
            <Preview>
              {/* BEGIN: Validation Form */}
              <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="col-span-12 intro-y lg:col-span-12">
                    <div className="input-form lg:col-span-6">
                      <FormLabel
                        htmlFor="validation-form-1"
                      // className="flex flex-col w-full sm:flex-row"
                      >
                        &gt;&gt;Upload Pdf For:<span className="text-danger">*</span><br />
                        <span style={{ color: "#6495ED" }}>{articleData?.article_title}</span>

                      </FormLabel>
                      <FormInput
                        {...register("pdf")}
                        id="validation-form-2"
                        type="file"
                        name="name"
                        onChange={handleFileChange}
                        className={clsx({
                          "border-danger": errors.pdf,
                        })}
                      />
                      <p> Uploaded File : {uploadFileName}</p>

                      {errors.pdf && (
                        <div className="mt-2 text-danger">
                          {typeof errors.pdf.message === "string" &&
                            errors.pdf.message}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* <div className="col-span-12 intro-y lg:col-span-6">
                               <div className="input-form lg:col-span-6">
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
                            </div> */}

                </div>
                {/* <div className="col-span-12 mt-5">
                        <FormLabel htmlFor="validation-form-1" className="flex flex-col w-full sm:flex-row">
                            Description<span className="text-danger">*</span>
                        </FormLabel>
                        <div className="editor-wrapper">
                          <CKEditor
                          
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
                       </div> */}
                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="col-span-12 intro-y lg:col-span-6"></div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <Button variant="primary" type="submit" className="mt-5" disabled={!file}>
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
