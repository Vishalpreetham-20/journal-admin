import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { twMerge } from "tailwind-merge";
import { Dialog as HeadlessDialog, Transition } from "@headlessui/react";
import { Fragment, createContext, useContext, useRef, useState } from "react";
const dialogContext = createContext({
    open: false,
    zoom: false,
    size: "md",
});
function Dialog({ children, className, as = "div", open = false, onClose, staticBackdrop, size = "md", ...props }) {
    const focusElement = useRef(null);
    const [zoom, setZoom] = useState(false);
    return (_jsx(dialogContext.Provider, { value: {
            open: open,
            zoom: zoom,
            size: size,
        }, children: _jsx(Transition, { appear: true, as: Fragment, show: open, children: _jsx(HeadlessDialog, { as: as, onClose: (value) => {
                    if (!staticBackdrop) {
                        return onClose(value);
                    }
                    else {
                        setZoom(true);
                        setTimeout(() => {
                            setZoom(false);
                        }, 300);
                    }
                }, initialFocus: focusElement, className: twMerge(["relative z-[60]", className]), ...props, children: children }) }) }));
}
Dialog.Panel = ({ children, className, as = "div", ...props }) => {
    const dialog = useContext(dialogContext);
    return (_jsxs(_Fragment, { children: [_jsx(Transition.Child, { as: "div", enter: "ease-in-out duration-500", enterFrom: "opacity-0", enterTo: "opacity-100", leave: "ease-in-out duration-[400ms]", leaveFrom: "opacity-100", leaveTo: "opacity-0", className: "fixed inset-0 bg-black/60", "aria-hidden": "true" }), _jsx(Transition.Child, { as: "div", enter: "ease-in-out duration-500", enterFrom: "opacity-0 -mt-16", enterTo: "opacity-100 mt-0 pt-16", leave: "ease-in-out duration-[400ms]", leaveFrom: "opacity-100 pt-16", leaveTo: "opacity-0 -mt-16 pt-0", className: "fixed inset-0 pb-16 overflow-y-auto", children: _jsx(HeadlessDialog.Panel, { as: as, className: twMerge([
                        "w-[90%] mx-auto bg-white relative rounded-md shadow-md transition-transform dark:bg-darkmode-600",
                        dialog.size == "md" && "sm:w-[460px]",
                        dialog.size == "sm" && "sm:w-[300px]",
                        dialog.size == "lg" && "sm:w-[600px]",
                        dialog.size == "xl" && "sm:w-[600px] lg:w-[900px]",
                        dialog.zoom && "scale-105",
                        className,
                    ]), ...props, children: children }) })] }));
};
Dialog.Title = ({ children, className, as = "div", ...props }) => {
    return (_jsx(HeadlessDialog.Title, { as: as, className: twMerge([
            "flex items-center px-5 py-3 border-b border-slate-200/60 dark:border-darkmode-400",
            className,
        ]), ...props, children: children }));
};
Dialog.Description = ({ children, className, as = "div", ...props }) => {
    return (_jsx(HeadlessDialog.Description, { as: as, className: twMerge(["p-5", className]), ...props, children: children }));
};
Dialog.Footer = ({ children, className, as, ...props }) => {
    const Component = as || "div";
    return (_jsx(Component, { className: twMerge([
            "px-5 py-3 text-right border-t border-slate-200/60 dark:border-darkmode-400",
            className,
        ]), ...props, children: children }));
};
export default Dialog;
