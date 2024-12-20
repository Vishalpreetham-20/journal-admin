import { jsx as _jsx } from "react/jsx-runtime";
import "@/assets/css/vendors/zoom-vanilla.css";
import "zoom-vanilla.js/dist/zoom-vanilla.min.js";
function ImageZoom(props) {
    return _jsx("img", { "data-action": "zoom", ...props });
}
export default ImageZoom;
