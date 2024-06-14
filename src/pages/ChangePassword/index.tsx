import _ from "lodash";
import fakerData from "@/utils/faker";
import Button from "@/components/Base/Button";
import { FormInput, FormLabel } from "@/components/Base/Form";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import clsx from "clsx";
import { useSelector } from "react-redux";
import { RootState } from "@/stores/store";
import React,{useEffect, useRef, useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";

interface FormData {
  user_uuid?: string;
  oldPassword : string;
  newPassword: string;
  confirm_password? : string;
}

function Main() {
  const schema = yup
      .object({
        user_uuid : yup.string().required("user is required."),
        oldPassword : yup.string().required("Old Password is required."),
        newPassword : yup.string().required("New Password is required."),
        confirm_password: yup.string()
        .required("Confirm Password is required.")
        .oneOf([yup.ref('newPassword')], 'New Passwords must match with Confirm Password')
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
        user_uuid: useSelector((state: RootState) =>(state.auth.login_user?.user!=undefined)?state.auth.login_user?.user?.uuid:""),
        oldPassword: "",
        newPassword: "",
        confirm_password : ""
      },
    });
    const onSubmit = async (payload: FormData) => {
 
      const result = await trigger();
      if (result) {
        try {
          delete payload?.confirm_password;
          delete payload?.user_uuid;
          const accessToken = localStorage.getItem('accessToken');
          const response = await fetch(`${API_BASE_URL}/auth/change/password`, {
            method: 'POST',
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
          localStorage.removeItem('userData')
          window.location.href = "/login"
        } catch (error: any) {
          toastFailed(error.message);
        }
      }
    };
  return (
    <>
 
      <div className="grid grid-cols-12 gap-6">
        {/* BEGIN: Profile Menu */}
  
        {/* END: Profile Menu */}
        <div className="col-span-12 lg:col-span-12 2xl:col-span-9 flex justify-center">
        <div className="intro-y box lg:mt-5 w-full lg:w-auto">
        <div className="flex justify-center p-5 border-b border-slate-200/60 dark:border-darkmode-400">
          <div className="flex justify-center">
            <h2 className="mr-auto text-base font-medium">Change Password</h2>
          </div>
        </div>
        <form className="validate-form"  onSubmit={handleSubmit(onSubmit)}>
         <div className="p-5">
            <div>
                <FormLabel htmlFor="change-password-form-1">
                    Old Password
                </FormLabel>
                <FormInput
                    id="change-password-form-1"
                    type="password"
                    placeholder="Enter Old Password"
                    {...register("oldPassword")}
                    className={clsx({
                      "sm": "mt-2 mr-2",
                      "border-danger": errors.oldPassword,
                      })}
                />
                {errors.oldPassword && (
                    <div className="mt-2 text-danger">
                        {typeof errors.oldPassword.message === "string" &&
                          errors.oldPassword.message}
                    </div>
                )}
            </div>
            <div className="mt-3">
                <FormLabel htmlFor="change-password-form-2">
                    New Password
                </FormLabel>
                <FormInput
                    id="change-password-form-2"
                    type="password"
                    placeholder="Enter New Password"
                    {...register("newPassword")}
                    className={clsx({
                      "sm": "mt-2 mr-2",
                      "border-danger": errors.newPassword,
                      })}
                />
                {errors.newPassword && (
                    <div className="mt-2 text-danger">
                        {typeof errors.newPassword.message === "string" &&
                          errors.newPassword.message}
                    </div>
                )}
            </div>
            <div className="mt-3">
                <FormLabel htmlFor="change-password-form-3">
                    Confirm Password
                </FormLabel>
                <FormInput
                    id="change-password-form-3"
                    type="password"
                    placeholder="Enter Confirm Password"
                    {...register("confirm_password")}
                    className={clsx({
                      "sm": "mt-2 mr-2",
                      "border-danger": errors.confirm_password,
                      })}
                />
                {errors.confirm_password && (
                    <div className="mt-2 text-danger">
                        {typeof errors.confirm_password.message === "string" &&
                          errors.confirm_password.message}
                    </div>
                )}
            </div>
            <div className="flex justify-center">
              <Button variant="primary" type="submit" className="mt-4">
                  Change Password
              </Button>
            </div>
         </div>
        </form>
    </div>
</div>
      </div>
    </>
  );
}

export default Main;
