import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const HtmlPreviewData = location.state;
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Article previw HTML" }), _jsx("a", { href: `/article-preview?journalUUID=${encodeURIComponent(btoa(HtmlPreviewData.journal_uuid))}`, rel: "noopener noreferrer", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsxs(Preview, { children: [_jsx("div", { className: "col-span-12 mt-5", children: _jsx("h1", { style: { fontSize: 18, color: "#838990" }, children: _jsx("b", { children: HtmlPreviewData.article_title }) }) }), _jsx("div", { className: "col-span-12 mt-2", children: _jsxs("b", { children: [HtmlPreviewData.author_name, " "] }) }), _jsxs("div", { className: "col-span-12 mt-2", children: [_jsx("b", { children: "Correspondence : " }), "Tnley Deraj, Department Of Molecular Biology University Of Punjab, Lahore Pakistan. Email: ", _jsx("span", { style: { color: "#3387e9" }, children: "sana.s@gmail.com" })] }), HtmlPreviewData.fulltexts.map(item => _jsxs(_Fragment, { children: [_jsxs("div", { className: "col-span-12 mt-3", children: [_jsx("h1", { children: _jsxs("b", { children: [item.heading_details[0]?.heading, " "] }) }), _jsx("b", {})] }), _jsx("div", { className: "col-span-12 mt-5", children: _jsx("div", { dangerouslySetInnerHTML: { __html: item.content } }) })] }))] }) })] }) }) }));
}
export default Main;
