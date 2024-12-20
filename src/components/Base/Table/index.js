import { jsx as _jsx } from "react/jsx-runtime";
import { twMerge } from "tailwind-merge";
import { createContext, useContext } from "react";
const tableContext = createContext({
    dark: false,
    bordered: false,
    hover: false,
    striped: false,
    sm: false,
});
function Table({ className, dark, bordered, hover, striped, sm, ...props }) {
    return (_jsx(tableContext.Provider, { value: {
            dark: dark,
            bordered: bordered,
            hover: hover,
            striped: striped,
            sm: sm,
        }, children: _jsx("table", { className: twMerge([
                "w-full text-left",
                dark && "bg-dark text-white dark:bg-black/30",
                className,
            ]), ...props, children: props.children }) }));
}
const theadContext = createContext({
    variant: "default",
});
Table.Thead = ({ className, ...props }) => {
    return (_jsx(theadContext.Provider, { value: {
            variant: props.variant,
        }, children: _jsx("thead", { className: twMerge([
                props.variant === "light" && "bg-slate-200/60 dark:bg-slate-200",
                props.variant === "dark" && "bg-dark text-white dark:bg-black/30",
                className,
            ]), ...props, children: props.children }) }));
};
Table.Tbody = ({ className, ...props }) => {
    return _jsx("thead", { className: className, children: props.children });
};
Table.Tr = ({ className, ...props }) => {
    const table = useContext(tableContext);
    return (_jsx("tr", { className: twMerge([
            table.hover &&
                "[&:hover_td]:bg-slate-100 [&:hover_td]:dark:bg-darkmode-300 [&:hover_td]:dark:bg-opacity-50",
            table.striped &&
                "[&:nth-of-type(odd)_td]:bg-slate-100 [&:nth-of-type(odd)_td]:dark:bg-darkmode-300 [&:nth-of-type(odd)_td]:dark:bg-opacity-50",
            className,
        ]), ...props, children: props.children }));
};
Table.Th = ({ className, ...props }) => {
    const table = useContext(tableContext);
    const thead = useContext(theadContext);
    return (_jsx("th", { className: twMerge([
            "font-medium px-5 py-3 border-b-2 dark:border-darkmode-300",
            thead.variant === "light" && "border-b-0 text-slate-700",
            thead.variant === "dark" && "border-b-0",
            table.dark && "border-slate-600 dark:border-darkmode-300",
            table.bordered && "border-l border-r border-t",
            table.sm && "px-4 py-2",
            className,
        ]), ...props, children: props.children }));
};
Table.Td = ({ className, ...props }) => {
    const table = useContext(tableContext);
    return (_jsx("td", { className: twMerge([
            "px-5 py-3 border-b dark:border-darkmode-300",
            table.dark && "border-slate-600 dark:border-darkmode-300",
            table.bordered && "border-l border-r border-t",
            table.sm && "px-4 py-2",
            className,
        ]), ...props, children: props.children }));
};
export default Table;
