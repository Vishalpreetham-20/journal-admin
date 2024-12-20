import { jsx as _jsx } from "react/jsx-runtime";
import "@/assets/css/vendors/litepicker.css";
import { createRef, useEffect, useRef } from "react";
import { setValue, init, reInit } from "./litepicker";
import { FormInput } from "@/components/Base/Form";
function Litepicker(props) {
    const initialRender = useRef(true);
    const litepickerRef = createRef();
    const tempValue = useRef(props.value);
    useEffect(() => {
        if (litepickerRef.current) {
            props.getRef(litepickerRef.current);
        }
        if (initialRender.current) {
            setValue(props);
            if (litepickerRef.current !== null) {
                init(litepickerRef.current, props);
            }
            initialRender.current = false;
        }
        else {
            if (tempValue.current !== props.value && litepickerRef.current !== null) {
                reInit(litepickerRef.current, props);
            }
        }
        tempValue.current = props.value;
    }, [props.value]);
    const { options, value, onChange, getRef, ...computedProps } = props;
    return (_jsx(FormInput, { ref: litepickerRef, type: "text", value: props.value, onChange: (e) => {
            props.onChange(e.target.value);
        }, ...computedProps }));
}
Litepicker.defaultProps = {
    options: {},
    value: "",
    onChange: () => { },
    getRef: () => { },
};
export default Litepicker;
