import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import errorIllustration from "@/assets/images/error-illustration.svg";
import Button from "@/components/Base/Button";
function Main() {
    return (_jsx(_Fragment, { children: _jsxs("div", { className: "py-2 bg-gradient-to-b from-theme-1 to-theme-2 dark:from-darkmode-800 dark:to-darkmode-800", children: [_jsx(ThemeSwitcher, {}), _jsx("div", { className: "container", children: _jsxs("div", { className: "flex flex-col items-center justify-center h-screen text-center error-page lg:flex-row lg:text-left", children: [_jsx("div", { className: "-intro-x lg:mr-20", children: _jsx("img", { alt: "Midone Tailwind HTML Admin Template", className: "w-[450px] h-48 lg:h-auto", src: errorIllustration }) }), _jsxs("div", { className: "mt-10 text-white lg:mt-0", children: [_jsx("div", { className: "font-medium intro-x text-8xl", children: "404" }), _jsx("div", { className: "mt-5 text-xl font-medium intro-x lg:text-3xl", children: "Oops. This page has gone missing." }), _jsx("div", { className: "mt-3 text-lg intro-x", children: "You may have mistyped the address or the page may have moved." }), _jsx(Button, { className: "px-4 py-3 mt-10 text-white border-white intro-x dark:border-darkmode-400 dark:text-slate-200", children: "Back to Home" })] })] }) })] }) }));
}
export default Main;
