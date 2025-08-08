import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
import { Base64 } from "@/utils/base64";
import React from "react";

function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Add useEffect for comprehensive debugging
    React.useEffect(() => {
        console.log("=== HTML Preview Debug Info ===");
        console.log("Location state:", location.state);
        console.log("URL search params:", window.location.search);
        console.log("All localStorage keys:", Object.keys(localStorage));
        
        // Check for html-preview-state
        const storedData = localStorage.getItem("html-preview-state");
        console.log("Stored html-preview-state:", storedData);
        
        // Check for URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const dataParam = urlParams.get('data');
        console.log("URL data parameter:", dataParam);
        
        if (dataParam) {
            try {
                const decodedData = JSON.parse(decodeURIComponent(dataParam));
                console.log("URL data decoded successfully:", decodedData);
            } catch (error) {
                console.error("URL data decode error:", error);
            }
        }
    }, []);
    
    // Try to get data from location.state first, then from localStorage
    let HtmlPreviewData = null;
    
    console.log("HTML Preview Page - Location state:", location.state);
    console.log("HTML Preview Page - All localStorage keys:", Object.keys(localStorage));
    console.log("HTML Preview Page - URL search params:", window.location.search);
    
    if (location.state) {
        HtmlPreviewData = location.state;
        console.log("Using location.state data:", HtmlPreviewData);
    } else {
        // Try to get from localStorage (for new tab scenarios)
        const storedData = localStorage.getItem("html-preview-state");
        const storedTimestamp = localStorage.getItem("html-preview-state-timestamp");
        console.log("Stored data from localStorage:", storedData);
        console.log("Stored timestamp from localStorage:", storedTimestamp);
        
        if (storedData && storedTimestamp) {
            try {
                HtmlPreviewData = JSON.parse(storedData);
                // Clean up localStorage after retrieving
                localStorage.removeItem("html-preview-state");
                localStorage.removeItem("html-preview-state-timestamp");
                console.log("Successfully parsed localStorage data:", HtmlPreviewData);
            } catch (error) {
                console.error("Error parsing stored data:", error);
                return _jsx("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: _jsxs(_Fragment, { children: [_jsx("h2", { className: "mr-auto text-base font-medium", style: { color: "red" }, children: "Invalid data. Please go back and try again." }), _jsx(Button, { variant: "primary", onClick: () => window.close(), children: _jsx(Lucide, { icon: "CornerUpLeft" }) })] }) });
            }
        } else {
            // Try to get from URL parameters as last resort
            const urlParams = new URLSearchParams(window.location.search);
            const dataParam = urlParams.get('data');
            console.log("URL data parameter:", dataParam);
            if (dataParam) {
                try {
                    const decodedData = JSON.parse(decodeURIComponent(dataParam));
                    HtmlPreviewData = decodedData;
                    console.log("Successfully parsed URL parameter data:", HtmlPreviewData);
                } catch (error) {
                    console.error("Error parsing URL parameter data:", error);
                    // Try without decodeURIComponent as fallback
                    try {
                        const decodedData = JSON.parse(dataParam);
                        HtmlPreviewData = decodedData;
                        console.log("Successfully parsed URL parameter data (fallback):", HtmlPreviewData);
                    } catch (fallbackError) {
                        console.error("Error parsing URL parameter data (fallback):", fallbackError);
                    }
                }
            }
            
            if (!HtmlPreviewData) {
                return _jsx("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: _jsxs(_Fragment, { children: [_jsx("h2", { className: "mr-auto text-base font-medium", style: { color: "red" }, children: "No data available. Please go back and try again." }), _jsx(Button, { variant: "primary", onClick: () => window.close(), children: _jsx(Lucide, { icon: "CornerUpLeft" }) })] }) });
            }
        }
    }

    // Check if we have valid data before rendering
    if (!HtmlPreviewData) {
        return _jsx("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: _jsxs(_Fragment, { children: [_jsx("h2", { className: "mr-auto text-base font-medium", style: { color: "red" }, children: "No data available. Please go back and try again." }), _jsx(Button, { variant: "primary", onClick: () => window.close(), children: _jsx(Lucide, { icon: "CornerUpLeft" }) })] }) });
    }

    // Validate that we have the required fields
    if (!HtmlPreviewData.journal_uuid) {
        console.error("Missing journal_uuid in data:", HtmlPreviewData);
        return _jsx("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: _jsxs(_Fragment, { children: [_jsx("h2", { className: "mr-auto text-base font-medium", style: { color: "red" }, children: "Invalid article data. Missing required information." }), _jsx(Button, { variant: "primary", onClick: () => window.close(), children: _jsx(Lucide, { icon: "CornerUpLeft" }) })] }) });
    }

    return _jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: " flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsx("h2", { className: "mr-auto text-base font-medium", children: "Article previw HTML" }), _jsx("a", { href: `/article-preview?journalUUID=${encodeURIComponent(Base64.encode(HtmlPreviewData?.journal_uuid || ''))}`, rel: "noopener noreferrer", children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsxs(Preview, { children: [_jsx("div", { className: "col-span-12 mt-5", children: _jsx("h1", { style: { fontSize: 18, color: "#838990" }, children: _jsx("b", { children: HtmlPreviewData?.article_title || 'No Title' }) }) }), _jsx("div", { className: "col-span-12 mt-2", children: _jsxs("b", { children: [HtmlPreviewData?.author_name || 'No Author', " "] }) }), _jsxs("div", { className: "col-span-12 mt-2", children: [_jsx("b", { children: "Correspondence : " }), "Tnley Deraj, Department Of Molecular Biology University Of Punjab, Lahore Pakistan. Email: ", _jsx("span", { style: { color: "#3387e9" }, children: "sana.s@gmail.com" })] }), (HtmlPreviewData?.fulltexts || []).map((item, index) => _jsxs(_Fragment, { key: index, children: [_jsxs("div", { className: "col-span-12 mt-3", children: [_jsx("h1", { children: _jsxs("b", { children: [item?.heading_details?.[0]?.heading || 'No Heading', " "] }) }), _jsx("b", {})] }), _jsx("div", { className: "col-span-12 mt-5", children: _jsx("div", { dangerouslySetInnerHTML: { __html: item?.content || '' } }) })] }))] }) })] }) }) });
}

export default Main;
