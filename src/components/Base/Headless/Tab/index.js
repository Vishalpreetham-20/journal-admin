import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { twMerge } from "tailwind-merge";
import { Tab as HeadlessTab, Transition } from "@headlessui/react";
import { Fragment, createContext, useContext } from "react";
const tabContext = createContext({
    selected: false,
});
const listContext = createContext({
    variant: "tabs",
});
function Tab({ children, className, fullWidth = true, ...props }) {
    const list = useContext(listContext);
    return (_jsx(HeadlessTab, { as: Fragment, children: ({ selected }) => (_jsx("li", { className: twMerge([
                "focus-visible:outline-none",
                fullWidth && "flex-1",
                list.variant == "tabs" && "-mb-px",
            ]), ...props, children: _jsx(tabContext.Provider, { value: {
                    selected: selected,
                }, children: typeof children === "function" ? (children({
                    selected: selected,
                    disabled: false
                })) : (children) }) })) }));
}
Tab.Button = ({ children, className, as, ...props }) => {
    const tab = useContext(tabContext);
    const list = useContext(listContext);
    const Component = as || "a";
    return (_jsx(Component, { className: twMerge([
            "cursor-pointer block appearance-none px-5 py-2.5 border border-transparent text-slate-700 dark:text-slate-400",
            tab.selected && "text-slate-800 dark:text-white",
            // Default
            list.variant == "tabs" &&
                "block border-transparent rounded-t-md dark:border-transparent",
            list.variant == "tabs" &&
                tab.selected &&
                "bg-white border-slate-200 border-b-transparent font-medium dark:bg-transparent dark:border-t-darkmode-400 dark:border-b-darkmode-600 dark:border-x-darkmode-400",
            list.variant == "tabs" &&
                !tab.selected &&
                "hover:bg-slate-100 dark:hover:bg-darkmode-400 dark:hover:border-transparent",
            // Pills
            list.variant == "pills" && "rounded-md border-0",
            list.variant == "pills" &&
                tab.selected &&
                "bg-primary text-white font-medium",
            // Boxed tabs
            list.variant == "boxed-tabs" &&
                "shadow-[0px_3px_20px_#0000000b] rounded-md",
            list.variant == "boxed-tabs" &&
                tab.selected &&
                "bg-primary text-white font-medium",
            // Link tabs
            list.variant == "link-tabs" &&
                "border-b-2 border-transparent dark:border-transparent",
            list.variant == "link-tabs" &&
                tab.selected &&
                "border-b-primary font-medium dark:border-b-primary",
            className,
        ]), ...props, children: children }));
};
Tab.Group = ({ children, ...props }) => {
    return (_jsx(HeadlessTab.Group, { as: "div", ...props, children: children }));
};
Tab.List = ({ children, className, variant = "tabs", ...props }) => {
    return (_jsx(listContext.Provider, { value: {
            variant: variant,
        }, children: _jsx(HeadlessTab.List, { as: "ul", className: twMerge([
                variant == "tabs" &&
                    "border-b border-slate-200 dark:border-darkmode-400",
                "w-full flex",
                className,
            ]), ...props, children: children }) }));
};
Tab.Panels = ({ children, className, ...props }) => {
    return (_jsx(HeadlessTab.Panels, { as: "div", className: className, ...props, children: children }));
};
Tab.Panel = ({ children, className, ...props }) => {
    return (_jsx(HeadlessTab.Panel, { as: Fragment, children: ({ selected }) => (_jsx(Transition, { appear: true, as: "div", show: selected, enter: "transition-opacity duration-300", enterFrom: "opacity-0", enterTo: "opacity-100", leave: "transition-opacity duration-300", leaveFrom: "opacity-100", leaveTo: "opacity-0", className: className, ...props, children: _jsx(_Fragment, { children: typeof children === "function"
                    ? children({
                        selected: selected,
                    })
                    : children }) })) }));
};
export default Tab;
