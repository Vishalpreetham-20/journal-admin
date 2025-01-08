import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ScrollToTop from "@/components/Base/ScrollToTop";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./stores/store";
import Router from "./router";
import "./assets/css/app.css";
// import '@ckeditor/ckeditor5-build-classic/build/ckeditor.css';

ReactDOM.createRoot(document.getElementById("root")).render(_jsxs(BrowserRouter, { children: [_jsx(Provider, { store: store, children: _jsx(Router, {}) }), _jsx(ScrollToTop, {})] }));
