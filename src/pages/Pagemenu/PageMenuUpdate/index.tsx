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
  import { Link,useLocation,useNavigate } from "react-router-dom";
  import "react-image-upload/dist/index.css";
  import { toastSuccess, toastFailed } from "@/stores/services/toats";
  import API_BASE_URL from "@/stores/constant";
  import { useEffect, useState } from "react";

  interface ParentMenunterface{
    _id : string,
    menu : string,
    slug : string,
    uuid : string
  }

  interface FormData {
    parent_menu_uuid?: any,
    menu: string;
    slug: string;
    is_paraent? : any;
    is_active : string;
    sort_order : number;
  }

  interface FormEditData {
    parent_menu_uuid?: any,
    menu: string;
    slug: string;
    is_paraent? : any;
    is_active : string;
    sort_order : number;
    uuid : string
  }
  
  
  function Main() {
    const navigate = useNavigate();
    const location = useLocation();

    const pageMenuEditData: FormEditData = location.state;
    const [parentMenu, setParentMenu]  = useState(false);

    const [parentMenuData, setParentMenuData] = useState<ParentMenunterface[]>([]);
    const [ slug, setSlug] = useState<string>("");
    
    const slugify =(text: string) => {
      return text
          .toLowerCase() 
          .replace(/[^a-z0-9\s-]/g, '') 
          .trim() 
          .replace(/\s+/g, '-') 
          .replace(/--+/g, '-') 
          .replace(/^-|-$/g, '');
    }

    const slugGenerate = (event:any) =>{
      setSlug(slugify(event.target.value));
      setValue('slug', slug);
    }

    useEffect(()=>{
        setParentMenu(pageMenuEditData.is_paraent);
        const getParentMenuList = async () => {
          try {
            const accessToken = localStorage.getItem('accessToken');    
            const response = await fetch(`${API_BASE_URL}/admin/pagemenu/parentmenu`, {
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
            setParentMenuData(data?.data);
          } catch (error:any) {
            toastFailed(error.message);
          }
        };
        getParentMenuList();
      },[])

    const schema = yup
      .object({
        parent_menu_uuid : yup.string().notRequired(),
        menu: yup.string().required("Menu is required.").min(2),
        slug: yup.string().required('Slug is required'),
        is_paraent : yup.boolean().notRequired().default(false),
        sort_order : yup.number().required("Sort Order is required"),
        is_active : yup.string().required("Status is required.")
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
        parent_menu_uuid: pageMenuEditData.parent_menu_uuid,
        menu: pageMenuEditData.menu,
        slug: pageMenuEditData.slug,
        is_paraent: pageMenuEditData.is_paraent,
        sort_order: pageMenuEditData.sort_order,
        is_active : pageMenuEditData.is_active
      },
    });

  
    
    const onSubmit = async (payload: FormData) => {
      const result = await trigger();
      if (result) {
        try {
          const accessToken = localStorage.getItem('accessToken');
          const response = await fetch(`${API_BASE_URL}/admin/pagemenu/update/${pageMenuEditData.uuid}`, {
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
          navigate("/page-menu");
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
                      Page Menu Add
                    </h2>
                    <Link to="/page-menu">
                      <Button variant="primary">
                          <Lucide icon="CornerUpLeft" />
                      </Button>
                    </Link>
                  </div>
                  <div className="p-5">
                    <Preview>
                      {/* BEGIN: Validation Form */}
                      <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                        {/* Row-1 */}
                       <div className="grid grid-cols-12 gap-6 mt-5">
                            <div className="col-span-12 intro-y lg:col-span-6">
                               <div className="input-form lg:col-span-6">
                                  <h1 className="mb-2">Parent Menu</h1>
                                  <FormSelect
                                    className="w-full !box sm:mt-0"
                                  
                                    onChange={(event)=>{setValue("parent_menu_uuid", event.target.value)}}
                                    >
                                    <option>Select Parent Menu</option>
                                    {parentMenuData.map((item) => (
                                          <option 
                                          key={item.uuid} 
                                          value={item.uuid}
                                          selected={pageMenuEditData.parent_menu_uuid === item.uuid}
                                          >{item.menu}</option>
                                        ))}
                                    
                                  </FormSelect>
                                </div>
                            </div>
                            <div className="col-span-12 intro-y lg:col-span-6">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                       Menu Name<span className="text-danger">*</span>
                                        
                                    </FormLabel>
                                    <FormInput
                                        {...register("menu")}
                                        id="validation-form-2"
                                        type="text"
                                        name="menu"
                                        onChange={slugGenerate}
                                        className={clsx({
                                        "border-danger": errors.menu,
                                        })}
                                        placeholder="Enter Name"
                                    />
                                    {errors.menu && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.menu.message === "string" &&
                                            errors.menu.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                        </div>
                        {/* Row-2 */}
                        <div className="grid grid-cols-12 gap-6 mt-5">
                        <div className="col-span-12 intro-y lg:col-span-6">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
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
                                        placeholder="Enter Name"
                                    />
                                    {errors.slug && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.slug.message === "string" &&
                                            errors.slug.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="col-span-12 intro-y lg:col-span-6 mt-5">
                                <input
                                     key="is_parent"
                                     id={`is_parent`}
                                    type="checkbox"
                                    checked={parentMenu === true}
                                    onChange={(e) => {
                                        setValue('is_paraent', e.target.checked);
                                        setParentMenu(e.target.checked)
                                    }
                                    }
                                    value=""
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                  />
                                  <label htmlFor="checked-checkbox" className="ms-2 text-sm "><small  style={{color:"#d68910"}}> IS Parent Menu</small></label>
                            </div>
                            
                        </div>
                        {/* Row-3 */}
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
                                        defaultValue={pageMenuEditData.is_active ? "true" : "false"} 
                                        onChange={(event)=>{setValue("is_active", event.target.value)}}
                                        >
                                        <option> Status</option>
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
                                <div className="col-span-12 intro-y lg:col-span-6">
                                <div className="input-form">
                                    <FormLabel
                                        htmlFor="validation-form-2"
                                        className="flex flex-col w-full sm:flex-row"
                                    >
                                       Sort Order<span className="text-danger">*</span>
                                        
                                    </FormLabel>
                                    <FormInput
                                        {...register("sort_order")}
                                        id="validation-form-2"
                                        type="number"
                                        name="sort_order"
                                        className={clsx({
                                        "border-danger": errors.sort_order,
                                        })}
                                        placeholder="Enter Sort number"
                                    />
                                    {errors.sort_order && (
                                        <div className="mt-2 text-danger">
                                        {typeof errors.sort_order.message === "string" &&
                                            errors.sort_order.message}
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
  