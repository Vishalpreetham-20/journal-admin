import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Button from "@/components/Base/Button";
import { FormInput, FormLabel } from "@/components/Base/Form";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import clsx from "clsx";
import { useSelector } from "react-redux";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import API_BASE_URL from "@/stores/constant";
function Main() {
    const schema = yup
        .object({
        user_uuid: yup.string().required("user is required."),
        oldPassword: yup.string().required("Old Password is required."),
        newPassword: yup.string().required("New Password is required."),
        confirm_password: yup.string()
            .required("Confirm Password is required.")
            .oneOf([yup.ref('newPassword')], 'New Passwords must match with Confirm Password')
    })
        .required();
    const { register, trigger, handleSubmit, formState: { errors }, setValue } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            user_uuid: useSelector((state) => (state.auth.login_user?.user != undefined) ? state.auth.login_user?.user?.uuid : ""),
            oldPassword: "",
            newPassword: "",
            confirm_password: ""
        },
    });
    const onSubmit = async (payload) => {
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
                localStorage.removeItem('userData');
                window.location.href = "/login";
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    return (_jsx(_Fragment, { children: _jsx("div", { className: "grid grid-cols-12 gap-6", children: _jsx("div", { className: "col-span-12 lg:col-span-12 2xl:col-span-9 flex justify-center", children: _jsxs("div", { className: "intro-y box lg:mt-5 w-full lg:w-auto", children: [_jsx("div", { className: "flex justify-center p-5 border-b border-slate-200/60 dark:border-darkmode-400", children: _jsx("div", { className: "flex justify-center", children: _jsx("h2", { className: "mr-auto text-base font-medium", children: "Change Password" }) }) }), _jsx("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: _jsxs("div", { className: "p-5", children: [_jsxs("div", { children: [_jsx(FormLabel, { htmlFor: "change-password-form-1", children: "Old Password" }), _jsx(FormInput, { id: "change-password-form-1", type: "password", placeholder: "Enter Old Password", ...register("oldPassword"), className: clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.oldPassword,
                                                }) }), errors.oldPassword && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.oldPassword.message === "string" &&
                                                    errors.oldPassword.message }))] }), _jsxs("div", { className: "mt-3", children: [_jsx(FormLabel, { htmlFor: "change-password-form-2", children: "New Password" }), _jsx(FormInput, { id: "change-password-form-2", type: "password", placeholder: "Enter New Password", ...register("newPassword"), className: clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.newPassword,
                                                }) }), errors.newPassword && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.newPassword.message === "string" &&
                                                    errors.newPassword.message }))] }), _jsxs("div", { className: "mt-3", children: [_jsx(FormLabel, { htmlFor: "change-password-form-3", children: "Confirm Password" }), _jsx(FormInput, { id: "change-password-form-3", type: "password", placeholder: "Enter Confirm Password", ...register("confirm_password"), className: clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.confirm_password,
                                                }) }), errors.confirm_password && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.confirm_password.message === "string" &&
                                                    errors.confirm_password.message }))] }), _jsx("div", { className: "flex justify-center", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-4", children: "Change Password" }) })] }) })] }) }) }) }));
}
export default Main;
