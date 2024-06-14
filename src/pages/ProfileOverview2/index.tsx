import _ from "lodash";
import { useRef } from "react";
import fakerData from "@/utils/faker";
import { useSelector } from "react-redux";
import { RootState } from "@/stores/store";
import { useNavigate, Link } from 'react-router-dom';
import NoImage from "../../assets/images/noimage.png";

interface UserData{
  full_name : String,
  role : String,
  email : string,
  mobile : string
}

function Main() {
  const userData: UserData =  useSelector((state: RootState) =>(state.auth.login_user?.user!=undefined)?state.auth.login_user?.user:{});

  return (
    <>
      {/* <div className="flex items-center mt-8 intro-y">
        <h2 className="mr-auto text-lg font-medium">Profile Layout</h2>
      </div> */}
        {/* BEGIN: Profile Info */}
        <div className="px-5 pt-5 mt-5 intro-y box">
          <div className="flex flex-col pb-5 -mx-5  lg:flex-row  items-center justify-center">
              <div className="px-5 lg:justify-start" >
                  <div className="relative flex-none w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 image-fit">
                      <img
                          alt="Midone Tailwind HTML Admin Template"
                          className="rounded-full"
                          src={NoImage}
                      />
                  </div>
              </div>
          </div>
          <div className="flex flex-col pb-5 -mx-5 border-b lg:flex-row   items-center justify-center">
              <div className="px-5 lg:justify-start" >
                  
                  <div className="ml-5" >
                      <div className="w-24 flex justify-center text-lg font-medium truncate sm:w-40 sm:whitespace-normal">
                         {userData?.full_name.toUpperCase()}
                      </div>
                      <div className="text-slate-500 flex justify-between">
                        <div>
                           <b>Role :</b>
                        </div>
                         <div>
                            {userData?.role.toUpperCase()}
                         </div>
                      </div>
                      <div className="text-slate-500 flex justify-between">
                        <div>
                           <b>Email :</b>
                        </div>
                         <div>
                            {userData?.email}
                         </div>
                      </div>
                      <div className="text-slate-500 flex justify-between">
                        <div>
                           <b>Mobile :</b>
                        </div>
                         <div>
                            {userData?.mobile}
                         </div>
                      </div>
                  </div>
              </div>
          </div>
        </div>
        {/* END: Profile Info */}
    </>
  );
}

export default Main;
