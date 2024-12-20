import { jsx as _jsx } from "react/jsx-runtime";
import { useContext } from "react";
import { formInlineContext } from "../FormInline";
import { twMerge } from "tailwind-merge";
function FormLabel(props) {
    const formInline = useContext(formInlineContext);
    return (_jsx("label", { ...props, className: twMerge([
            "inline-block mb-2",
            formInline && "mb-2 sm:mb-0 sm:mr-5 sm:text-right",
            props.className,
        ]), children: props.children }));
}
export default FormLabel;
