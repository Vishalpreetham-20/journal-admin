import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect } from "react";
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
function Main() {
    const dispatch = useDispatch();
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
    const { register, trigger, formState: { errors }, getValues, } = useForm({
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
        const usernameField = document.getElementById("username");
        const passwordField = document.getElementById("password");
        if (usernameField && usernameField.value) {
            trigger("username");
        }
        if (passwordField && passwordField.value) {
            trigger("password");
        }
    }, [trigger]);
    // Show toast notifications
    const showToast = (type) => {
        const notificationId = type === "success" ? "success-notification-content" : "failed-notification-content";
        const notificationEl = document
            .querySelector(`#${notificationId}`)
            ?.cloneNode(true);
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
    const onSubmit = async (event) => {
        event.preventDefault();
        const isValid = await trigger();
        if (!isValid) {
            showToast("failed");
            return;
        }
        loginHandle();
        showToast("success");
    };
    return (_jsx(_Fragment, { children: _jsxs("div", { className: clsx([
                "p-3 sm:px-8 relative h-screen lg:overflow-hidden bg-primary xl:bg-white dark:bg-darkmode-800 xl:dark:bg-darkmode-600",
                "before:hidden before:xl:block before:content-[''] before:w-[57%] before:-mt-[28%] before:-mb-[16%] before:-ml-[13%] before:absolute before:inset-y-0 before:left-0 before:transform before:rotate-[-4.5deg] before:bg-primary/20 before:rounded-[100%] before:dark:bg-darkmode-400",
                "after:hidden after:xl:block after:content-[''] after:w-[57%] after:-mt-[20%] after:-mb-[13%] after:-ml-[13%] after:absolute after:inset-y-0 after:left-0 after:transform after:rotate-[-4.5deg] after:bg-primary after:rounded-[100%] after:dark:bg-darkmode-700",
            ]), children: [_jsx(ThemeSwitcher, {}), _jsx("div", { className: "container relative z-10 sm:px-10", children: _jsxs("div", { className: "block grid-cols-2 gap-4 xl:grid", children: [_jsxs("div", { className: "flex-col hidden min-h-screen xl:flex", children: [_jsx("a", { href: "", className: "flex items-center pt-5 -intro-x", children: _jsx("img", { alt: "Logo", className: "w-60", src: logoUrl }) }), _jsxs("div", { className: "my-auto", children: [_jsx("img", { alt: "Illustration", className: "w-1/2 -mt-16 -intro-x", src: illustrationUrl }), _jsxs("div", { className: "mt-10 text-4xl font-medium leading-tight text-white -intro-x", children: ["Sign in to your account", _jsx("br", {}), "To Start Session."] })] })] }), _jsx("div", { className: "flex h-screen py-5 my-10 xl:h-auto xl:py-0 xl:my-0", children: _jsxs("div", { className: "w-full px-5 py-8 mx-auto my-auto bg-white rounded-md shadow-md xl:ml-20 dark:bg-darkmode-600 xl:bg-transparent sm:px-8 xl:p-0 xl:shadow-none sm:w-3/4 lg:w-2/4 xl:w-auto", children: [_jsx("h2", { className: "text-2xl font-bold text-center intro-x xl:text-3xl xl:text-left", children: "Sign In" }), _jsxs("form", { className: "validate-form", onSubmit: onSubmit, children: [_jsxs("div", { className: "mt-8 intro-x", children: [_jsx(FormInput, { ...register("username"), type: "text", id: "username", name: "username", placeholder: "Username", autoComplete: "username", "aria-label": "Username", className: clsx("block px-4 py-3", {
                                                                "border-danger": errors.username,
                                                            }) }), errors.username && (_jsx("div", { className: "mt-2 text-danger", children: errors.username.message })), _jsx(FormInput, { ...register("password"), type: "password", id: "password", name: "password", placeholder: "Password", autoComplete: "current-password", "aria-label": "Password", className: clsx("block px-4 py-3 mt-5", {
                                                                "border-danger": errors.password,
                                                            }) }), errors.password && (_jsx("div", { className: "mt-2 text-danger", children: errors.password.message }))] }), _jsx("div", { className: "mt-5 text-center intro-x xl:mt-8 xl:text-center", children: _jsx(Button, { type: "submit", variant: "primary", className: "w-full px-4 py-3 align-top xl:w-32 xl:mr-3", children: "Login" }) })] }), _jsxs("div", { className: "mt-10 text-center intro-x xl:mt-24 text-slate-600 dark:text-slate-500 xl:text-left", children: ["By signing up, you agree to our", " ", _jsx("a", { className: "text-primary dark:text-slate-200", href: "", children: "Terms and Conditions" }), " ", "&", " ", _jsx("a", { className: "text-primary dark:text-slate-200", href: "", children: "Privacy Policy" })] })] }) })] }) })] }) }));
}
export default Main;
