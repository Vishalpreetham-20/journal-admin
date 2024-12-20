import { jsx as _jsx } from "react/jsx-runtime";
import { twMerge } from "tailwind-merge";
function Progress(props) {
    return (_jsx("div", { ...props, className: twMerge([
            "w-full h-2 bg-slate-200 rounded dark:bg-black/20",
            props.className,
        ]), children: props.children }));
}
Progress.Bar = (props) => {
    return (_jsx("div", { ...props, className: twMerge([
            "bg-primary h-full rounded text-xs text-white flex justify-center items-center",
            props.className,
        ]), children: props.children }));
};
export default Progress;
