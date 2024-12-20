import { jsx as _jsx } from "react/jsx-runtime";
import { twMerge } from "tailwind-merge";
function FormHelp(props) {
    return (_jsx("div", { ...props, className: twMerge(["text-xs text-slate-500 mt-2", props.className]), children: props.children }));
}
export default FormHelp;
