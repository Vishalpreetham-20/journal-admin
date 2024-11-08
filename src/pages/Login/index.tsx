import React, {useState,useEffect} from "react";
import { connect } from 'react-redux';
import { useDispatch } from 'react-redux';
import { loginUser } from '../../stores/auth/actions';

import ThemeSwitcher from "@/components/ThemeSwitcher";
import logoUrl from "@/assets/images/logo.png";
import illustrationUrl from "@/assets/images/illustration.svg";
import { FormInput, FormCheck } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import { yupResolver } from "@hookform/resolvers/yup";
import clsx from "clsx";
import Toastify from "toastify-js";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { ThunkDispatch } from "@reduxjs/toolkit";

function Main() {

  const [email, setEmail] = useState<string>(""); 
  const [password, setPassword] = useState<string>("");
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();


  const loginHandle= () =>{
    dispatch(loginUser(email, password));
  }

  const schema = yup
      .object({
        username: yup.string().required('Username is required'),
        password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
      })
      .required();

  const {
    register,
    trigger,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schema),
  });

  const onSubmit = async (event: React.ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = await trigger();
    if (!result) {
      const failedEl = document
        .querySelectorAll("#failed-notification-content")[0]
        .cloneNode(true) as HTMLElement;
      failedEl.classList.remove("hidden");
      Toastify({
        node: failedEl,
        duration: 3000,
        newWindow: true,
        close: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
      }).showToast();
    } else {
       loginHandle();
      const successEl = document
        .querySelectorAll("#success-notification-content")[0]
        .cloneNode(true) as HTMLElement;
      successEl.classList.remove("hidden");
      Toastify({
        node: successEl,
        duration: 3000,
        newWindow: true,
        close: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
      }).showToast();
    }
  };
  return (
    <>
      <div
        className={clsx([
          "p-3 sm:px-8 relative h-screen lg:overflow-hidden bg-primary xl:bg-white dark:bg-darkmode-800 xl:dark:bg-darkmode-600",
          "before:hidden before:xl:block before:content-[''] before:w-[57%] before:-mt-[28%] before:-mb-[16%] before:-ml-[13%] before:absolute before:inset-y-0 before:left-0 before:transform before:rotate-[-4.5deg] before:bg-primary/20 before:rounded-[100%] before:dark:bg-darkmode-400",
          "after:hidden after:xl:block after:content-[''] after:w-[57%] after:-mt-[20%] after:-mb-[13%] after:-ml-[13%] after:absolute after:inset-y-0 after:left-0 after:transform after:rotate-[-4.5deg] after:bg-primary after:rounded-[100%] after:dark:bg-darkmode-700",
        ])}
      >
        <ThemeSwitcher />
        <div className="container relative z-10 sm:px-10">
          <div className="block grid-cols-2 gap-4 xl:grid">
            {/* BEGIN: Login Info */}
            <div className="flex-col hidden min-h-screen xl:flex">
              <a href="" className="flex items-center pt-5 -intro-x">
                <img
                  alt="Midone Tailwind HTML Admin Template"
                  className="w-60"
                  src={logoUrl}
                />
                {/* <span className="ml-3 text-lg text-white"> JOURNALS ADMIN</span> */}
              </a>
              <div className="my-auto">
                <img
                  alt="Midone Tailwind HTML Admin Template"
                  className="w-1/2 -mt-16 -intro-x"
                  src={illustrationUrl}
                />
                <div className="mt-10 text-4xl font-medium leading-tight text-white -intro-x">
                  Sign in to your account<br />
                  To Start Session.
                </div>
                {/* <div className="mt-5 text-lg text-white -intro-x text-opacity-70 dark:text-slate-400">
                  Manage all your e-commerce accounts in one place
                </div> */}
              </div>
            </div>
            {/* END: Login Info */}
            {/* BEGIN: Login Form */}
            <div className="flex h-screen py-5 my-10 xl:h-auto xl:py-0 xl:my-0">
              <div className="w-full px-5 py-8 mx-auto my-auto bg-white rounded-md shadow-md xl:ml-20 dark:bg-darkmode-600 xl:bg-transparent sm:px-8 xl:p-0 xl:shadow-none sm:w-3/4 lg:w-2/4 xl:w-auto">
                <h2 className="text-2xl font-bold text-center intro-x xl:text-3xl xl:text-left">
                  Sign In
                </h2>
                <div className="mt-2 text-center intro-x text-slate-400 xl:hidden">
                  A few more clicks to sign in to your account. Manage all your
                  e-commerce accounts in one place
                </div>
                <form className="validate-form" onSubmit={onSubmit}>
                    <div className="mt-8 intro-x">
                      <FormInput
                       {...register("username")}
                        type="text"
                        className={clsx({
                          "block px-4 py-3 intro-x min-w-full xl" : "min-w-[350px]",
                          "border-danger": errors.username,
                          })}
                        placeholder="Username"
                        onChange={(event)=>setEmail(event.target.value)}
                      />
                        {errors.username && (
                            <div className="mt-2 text-danger">
                              {typeof errors.username.message === "string" &&
                                errors.username.message}
                            </div>
                        )}
                      <FormInput
                      {...register("password")}
                        type="password"
                        className={clsx({
                          "block px-4 py-3 mt-5 intro-x min-w-full xl" : "min-w-[350px]",
                          "border-danger": errors.password,
                          })}
                        placeholder="Password"
                        onChange={(event)=>setPassword(event.target.value)}
                      />
                      {errors.password && (
                            <div className="mt-2 text-danger">
                              {typeof errors.password.message === "string" &&
                                errors.password.message}
                            </div>
                        )}
                    </div>
                    <div className="flex mt-4 text-xs intro-x text-slate-600 dark:text-slate-500 sm:text-sm">
                      <div className="flex items-center mr-auto">
                        
                      </div>
                      <a href="">Forgot Password?</a>
                    </div>
                    <div className="mt-5 text-center intro-x xl:mt-8 xl:text-center">
                      <Button
                        type="submit"
                        variant="primary"
                        className="w-full px-4 py-3 align-top xl:w-32 xl:mr-3"
                      >
                        Login
                      </Button>
                      
                    </div>
                </form>
                <div className="mt-10 text-center intro-x xl:mt-24 text-slate-600 dark:text-slate-500 xl:text-left">
                  By signin up, you agree to our{" "}
                  <a className="text-primary dark:text-slate-200" href="">
                    Terms and Conditions
                  </a>{" "}
                  &{" "}
                  <a className="text-primary dark:text-slate-200" href="">
                    Privacy Policy
                  </a>
                </div>
              </div>
            </div>
            {/* END: Login Form */}
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
