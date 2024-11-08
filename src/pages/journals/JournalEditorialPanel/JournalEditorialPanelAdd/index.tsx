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
  import Lucide from "@/components/Base/Lucide";
  import { useForm } from "react-hook-form";
  import clsx from "clsx";
  import { yupResolver } from "@hookform/resolvers/yup";
  import * as yup from "yup";
  import { Link, useNavigate,useLocation } from "react-router-dom";
  import "react-image-upload/dist/index.css";
  import API_BASE_URL from "@/stores/constant";
  import { toastSuccess, toastFailed } from "@/stores/services/toats";
  import TomSelect from "@/components/Base/TomSelect";
  import { useState, useEffect } from "react";
  import "@/styles/custom.css";
  import { Base64 } from "@/utils/base64";
  
  interface JournalDataInterface {
    journal_name: string;
    uuid: string;
  }

  interface EditorialBoardData{
    uuid : string,
    name : string
  }

  interface FormData {
    journal_uuid: string;
    editor_in_chief_uuid: any;
    editorial_board_uuid: any;
  }
  
  function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    // const journalData: JournalDataInterface = location.state;
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('journalUUID');
    const [journalData, setJournalData] = useState(JSON.parse(Base64.decode(encodedData)));
    
    const [editorialBoard, setEditoralsBoard] = useState<string[]>([]);
    const [editorialChief, setEditoralsChief] = useState<string[]>([]);
    const [editorialBoardList, setEditorialBoardList] = useState<EditorialBoardData[]>([]);
    const schema = yup
        .object({
            journal_uuid: yup.string().required('Journal uuid is required'),
            editor_in_chief_uuid : yup.array().min(1, "Editorial Chief is required").required("Editorial Chief is required"),
            editorial_board_uuid : yup.array().min(1, "Editorial Board is required").required("Editorial Board is required"),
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
    });
    useEffect(()=>{
        setValue("editorial_board_uuid",editorialBoard);
    },[editorialBoard])

    useEffect(()=>{
        setValue("editor_in_chief_uuid",editorialChief)
    },[editorialChief])

    useEffect(()=>{
        const editorialBoard = async () => {
            
                try{
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/editorialBoardListDropdown`, {
                    method: 'GET',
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
                  setEditorialBoardList(data?.data);
                } catch (error:any) {
                  toastFailed(error.message)
                }
        };
        editorialBoard()
        const journalEditorialBoardDataGet = async()=>{
            try{
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/journalEditorialpanelEdit/${journalData?.uuid}`, {
                    method: 'GET',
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
                  console.log(data);
                    setValue("journal_uuid", journalData.uuid);
                    setValue("editorial_board_uuid", data?.data.editorial_board_uuid);
                    setValue("editor_in_chief_uuid", data?.data.editor_in_chief_uuid);
                    setEditoralsBoard(data?.data.editorial_board_uuid)
                    setEditoralsChief(data?.data.editor_in_chief_uuid)
                } catch (error:any) {
                  toastFailed(error.message)
                }
        }
        journalEditorialBoardDataGet()
    },[])
  
    const onSubmit = async (payload: FormData) => {
        const result = await trigger();
        if (result) {
            try{
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE_URL}/admin/journalEditorialpaneUpdate`, {
                method: 'POST',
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
              navigate("/journals")
            } catch (error:any) {
              toastFailed(error.message)
            }
        }
    };
  
    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                        <b style={{color:"green"}}>{journalData?.journal_name}</b>  Add/Edit Editorial Panel
                        </h2>
                        <Link to="/journals">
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
                                    {/* Editorial Board Select */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Select Editorial Board <span className="text-danger">*</span>
                                            </FormLabel>
                                            <TomSelect
                                              {...register("editorial_board_uuid")}
                                                id="post-form-3"
                                                value={editorialBoard}
                                                onChange={setEditoralsBoard}
                                                className="w-full"
                                                multiple
                                            >
                                                
                                                {editorialBoardList.map((item) => (
                                                <option key={item.uuid} value={item.uuid}>{item.name}</option>
                                                ))}
                                               
                                            </TomSelect>
                                            {errors.editorial_board_uuid && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.editorial_board_uuid.message === "string" &&
                                                        errors.editorial_board_uuid.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Editorial Board Select */}
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="last_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Select Editorial in Chief <span className="text-danger">*</span>
                                            </FormLabel>
                                            <TomSelect
                                              {...register("editor_in_chief_uuid")}
                                                id="post-form-3"
                                                value={editorialChief}
                                                onChange={setEditoralsChief}
                                                className="w-full"
                                                multiple
                                            >
                                                
                                                {editorialBoardList.map((item) => (
                                                <option key={item.uuid} value={item.uuid}>{item.name}</option>
                                                ))}
                                             
                                            </TomSelect>
                                            {errors.editor_in_chief_uuid && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.editor_in_chief_uuid.message === "string" &&
                                                        errors.editor_in_chief_uuid.message}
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