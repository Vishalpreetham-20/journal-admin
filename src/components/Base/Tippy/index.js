import { jsx as _jsx } from "react/jsx-runtime";
import "@/assets/css/vendors/tippy.css";
import { createRef, useEffect } from "react";
import tippy, { roundArrow, animateFill as animateFillPlugin, } from "tippy.js";
import clsx from "clsx";
const init = (el, props) => {
    tippy(el, {
        plugins: [animateFillPlugin],
        content: props.content,
        arrow: roundArrow,
        popperOptions: {
            modifiers: [
                {
                    name: "preventOverflow",
                    options: {
                        rootBoundary: "viewport",
                    },
                },
            ],
        },
        animateFill: false,
        animation: "shift-away",
        ...props.options,
    });
};
const Tippy = (props) => {
    const tippyRef = createRef();
    const Component = props.as || "span";
    const isDisabled = () => {
        if (tippyRef.current && tippyRef.current._tippy !== undefined) {
            props.disable
                ? tippyRef.current._tippy.disable()
                : tippyRef.current._tippy.enable();
        }
    };
    useEffect(() => {
        isDisabled();
    }, [props.disable]);
    useEffect(() => {
        if (props.getRef) {
            props.getRef && props.getRef(tippyRef.current);
        }
        if (tippyRef.current !== null) {
            init(tippyRef.current, props);
        }
        isDisabled();
    }, [props.content]);
    const { content, as, options, getRef, disable, className, ...computedProps } = props;
    return (_jsx(Component, { ref: tippyRef, className: clsx(["cursor-pointer", className]), ...computedProps, children: props.children }));
};
export default Tippy;
