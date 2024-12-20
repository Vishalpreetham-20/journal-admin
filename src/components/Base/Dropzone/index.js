import { jsx as _jsx } from "react/jsx-runtime";
import { createRef, useEffect } from "react";
import { init } from "./dropzone";
function Dropzone(props) {
    const fileUploadRef = createRef();
    useEffect(() => {
        if (fileUploadRef.current) {
            props.getRef(fileUploadRef.current);
            init(fileUploadRef.current, props);
        }
    }, [props.options, props.children]);
    const { options, getRef, ...computedProps } = props;
    return (_jsx("div", { ...computedProps, ref: fileUploadRef, className: "[&.dropzone]:border-2 [&.dropzone]:border-dashed dropzone [&.dropzone]:border-darkmode-200/60 [&.dropzone]:dark:bg-darkmode-600 [&.dropzone]:dark:border-white/5", children: _jsx("div", { className: "dz-message", children: props.children }) }));
}
Dropzone.defaultProps = {
    options: {},
    getRef: () => { },
};
export default Dropzone;
