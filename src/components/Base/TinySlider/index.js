import { jsx as _jsx } from "react/jsx-runtime";
import "@/assets/css/vendors/tiny-slider.css";
import { createRef, useRef, useEffect } from "react";
import { init, reInit } from "./tiny-slider";
import clsx from "clsx";
function TinySlider(props) {
    const initialRender = useRef(true);
    const sliderRef = createRef();
    useEffect(() => {
        if (sliderRef.current) {
            props.getRef(sliderRef.current);
            if (initialRender.current) {
                init(sliderRef.current, props);
                initialRender.current = false;
            }
            else {
                reInit(sliderRef.current);
            }
        }
    }, [props.options, props.children]);
    return (_jsx("div", { ref: sliderRef, className: clsx(["tiny-slider", props.className]), children: props.children }));
}
TinySlider.defaultProps = {
    options: {},
    getRef: () => { },
    className: "",
};
export default TinySlider;
