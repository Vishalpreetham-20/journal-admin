import { jsx as _jsx } from "react/jsx-runtime";
import { twMerge } from "tailwind-merge";
import Button from "../Button";
function Pagination({ className, children }) {
    return (_jsx("nav", { className: className, children: _jsx("ul", { className: "flex w-full mr-0 sm:w-auto sm:mr-auto", children: children }) }));
}
Pagination.Link = ({ className, active, children }) => {
    return (_jsx("li", { className: "flex-1 sm:flex-initial", children: _jsx(Button, { as: "a", className: twMerge([
                "min-w-0 sm:min-w-[40px] shadow-none font-normal flex items-center justify-center border-transparent text-slate-800 sm:mr-2 dark:text-slate-300 px-1 sm:px-3",
                active && "!box font-medium dark:bg-darkmode-400",
                className,
            ]), children: children }) }));
};
export default Pagination;
