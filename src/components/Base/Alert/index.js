import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef, useState, Fragment } from "react";
import { twMerge } from "tailwind-merge";
import { Transition } from "@headlessui/react";
const Alert = forwardRef(({ as, dismissible, variant, className, ...props }, ref) => {
    const [show, setShow] = useState(true);
    const Component = as || "div";
    // Variant styles
    const styles = {
        primary: "bg-primary border-primary text-white",
        secondary: "bg-secondary/70 border-secondary/70 text-slate-500",
        success: "bg-success border-success text-slate-900",
        warning: "bg-warning border-warning text-slate-900",
        pending: "bg-pending border-pending text-white",
        danger: "bg-danger border-danger text-white",
        dark: "bg-dark border-dark text-white",
        "outline-primary": "border-primary text-primary",
        "outline-secondary": "border-secondary text-slate-500",
        "outline-success": "border-success text-success",
        "outline-warning": "border-warning text-warning",
        "outline-pending": "border-pending text-pending",
        "outline-danger": "border-danger text-danger",
        "outline-dark": "border-dark text-dark",
        "soft-primary": "bg-primary border-primary bg-opacity-20 text-primary",
        "soft-secondary": "bg-slate-300 border-secondary bg-opacity-10 text-slate-500",
        "soft-success": "bg-success border-success bg-opacity-20 text-success",
        "soft-warning": "bg-warning border-warning bg-opacity-20 text-warning",
        "soft-pending": "bg-pending border-pending bg-opacity-20 text-pending",
        "soft-danger": "bg-danger border-danger bg-opacity-20 text-danger",
        "soft-dark": "bg-dark border-dark bg-opacity-20 text-dark",
    };
    const classes = twMerge([
        "relative border rounded-md px-5 py-4",
        variant ? styles[variant] : "",
        dismissible && "pl-5 pr-16",
        className,
    ]);
    return (_jsx(Transition, { as: Fragment, show: show, enter: "transition-all ease-linear duration-150", enterFrom: "invisible opacity-0 translate-y-1", enterTo: "visible opacity-100 translate-y-0", leave: "transition-all ease-linear duration-150", leaveFrom: "visible opacity-100 translate-y-0", leaveTo: "invisible opacity-0 translate-y-1", children: _jsx(Component, { ...props, ref: ref, role: "alert", className: classes, children: typeof props.children === "function"
                ? props.children({ dismiss: () => setShow(false) })
                : props.children }) }));
});
const DismissButton = ({ as, children, className, ...props }) => {
    const Component = as || "button";
    return (_jsx(Component, { ...props, type: "button", "aria-label": "Close", className: twMerge([
            "text-slate-800 py-2 px-3 absolute right-0 my-auto mr-2",
            className,
        ]), children: children }));
};
const AlertComponent = Object.assign(Alert, {
    DismissButton,
});
export default AlertComponent;
