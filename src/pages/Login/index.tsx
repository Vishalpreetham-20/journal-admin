import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginUser } from "../../stores/auth/actions";

import ThemeSwitcher from "@/components/ThemeSwitcher";
import logoUrl from "@/assets/images/logo.png";
import illustrationUrl from "@/assets/images/illustration.svg";
import { FormInput } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import { yupResolver } from "@hookform/resolvers/yup";
import clsx from "clsx";
import Toastify from "toastify-js";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { ThunkDispatch } from "@reduxjs/toolkit";

function Main() {
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();

  // Validation schema
  const schema = yup
    .object({
      username: yup.string().required("Username is required"),
      password: yup
        .string()
        .required("Password is required")
        .min(6, "Password must be at least 6 characters"),
    })
    .required();

  const {
    register,
    trigger,
    formState: { errors },
    getValues,
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schema),
  });

  // Handle login action
  const loginHandle = () => {
    const { username, password } = getValues();
    dispatch(loginUser(username, password));
  };

  // Autofill handling
  useEffect(() => {
    const usernameField = document.getElementById("username") as HTMLInputElement;
    const passwordField = document.getElementById("password") as HTMLInputElement;

    if (usernameField && usernameField.value) {
      trigger("username");
    }
    if (passwordField && passwordField.value) {
      trigger("password");
    }
  }, [trigger]);

  // Show toast notifications
  const showToast = (type: "success" | "failed") => {
    const notificationId =
      type === "success" ? "success-notification-content" : "failed-notification-content";
    const notificationEl = document
      .querySelector(`#${notificationId}`)
      ?.cloneNode(true) as HTMLElement;
    if (notificationEl) {
      notificationEl.classList.remove("hidden");
      Toastify({
        node: notificationEl,
        duration: 3000,
        newWindow: true,
        close: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
      }).showToast();
    }
  };

  // Form submission handler
  const onSubmit = async (event: React.ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    const isValid = await trigger();

    if (!isValid) {
      showToast("failed");
      return;
    }

    loginHandle();
    showToast("success");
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
            {/* Login Info */}
            <div className="flex-col hidden min-h-screen xl:flex">
              <a href="" className="flex items-center pt-5 -intro-x">
                <img alt="Logo" className="w-60" src={logoUrl} />
              </a>
              <div className="my-auto">
                <img
                  alt="Illustration"
                  className="w-1/2 -mt-16 -intro-x"
                  src={illustrationUrl}
                />
                <div className="mt-10 text-4xl font-medium leading-tight text-white -intro-x">
                  Sign in to your account
                  <br />
                  To Start Session.
                </div>
              </div>
            </div>

            {/* Login Form */}
            <div className="flex h-screen py-5 my-10 xl:h-auto xl:py-0 xl:my-0">
              <div className="w-full px-5 py-8 mx-auto my-auto bg-white rounded-md shadow-md xl:ml-20 dark:bg-darkmode-600 xl:bg-transparent sm:px-8 xl:p-0 xl:shadow-none sm:w-3/4 lg:w-2/4 xl:w-auto">
                <h2 className="text-2xl font-bold text-center intro-x xl:text-3xl xl:text-left">
                  Sign In
                </h2>
                <form className="validate-form" onSubmit={onSubmit}>
                  <div className="mt-8 intro-x">
                    <FormInput
                      {...register("username")}
                      type="text"
                      id="username"
                      name="username"
                      placeholder="Username"
                      autoComplete="username"
                      aria-label="Username"
                      className={clsx("block px-4 py-3", {
                        "border-danger": errors.username,
                      })}
                    />
                    {errors.username && (
                      <div className="mt-2 text-danger">{errors.username.message}</div>
                    )}

                    <FormInput
                      {...register("password")}
                      type="password"
                      id="password"
                      name="password"
                      placeholder="Password"
                      autoComplete="current-password"
                      aria-label="Password"
                      className={clsx("block px-4 py-3 mt-5", {
                        "border-danger": errors.password,
                      })}
                    />
                    {errors.password && (
                      <div className="mt-2 text-danger">{errors.password.message}</div>
                    )}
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
                  By signing up, you agree to our{" "}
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
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
