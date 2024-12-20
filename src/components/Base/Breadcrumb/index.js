import { jsx as _jsx } from "react/jsx-runtime";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { createContext, useContext } from "react";
const breadcrumbContext = createContext({
    light: undefined,
});
function Breadcrumb({ className, light, children }) {
    return (_jsx(breadcrumbContext.Provider, { value: {
            light: light,
        }, children: _jsx("nav", { className: clsx(["flex", className]), "aria-label": "breadcrumb", children: _jsx("ol", { className: clsx([
                    "flex items-center text-primary dark:text-slate-300",
                    { "text-white/90": light },
                ]), children: Array.isArray(children)
                    ? children.map((item, key) => {
                        return {
                            ...item,
                            props: {
                                ...item.props,
                                key: key,
                            },
                        };
                    })
                    : children }) }) }));
}
Breadcrumb.Link = ({ className, to = "", active = false, children, key = 0, ...attr }) => {
    const breadcrumb = useContext(breadcrumbContext);
    return (_jsx("li", { className: clsx([
            className,
            key > 0 && "relative ml-5 pl-0.5",
            !breadcrumb.light &&
                key > 0 &&
                "before:content-[''] before:w-[14px] before:h-[14px] before:bg-chevron-black before:transform before:rotate-[-90deg] before:bg-[length:100%] before:-ml-[1.125rem] before:absolute before:my-auto before:inset-y-0",
            breadcrumb.light &&
                key > 0 &&
                "before:content-[''] before:w-[14px] before:h-[14px] before:bg-chevron-white before:transform before:rotate-[-90deg] before:bg-[length:100%] before:-ml-[1.125rem] before:absolute before:my-auto before:inset-y-0",
            key > 0 && "dark:before:bg-bredcrumb-chevron-darkmode",
            !breadcrumb.light &&
                active &&
                "text-slate-600 cursor-text dark:text-slate-400",
            breadcrumb.light && active && "text-white/70",
        ]), ...attr, children: _jsx(Link, { to: to, children: children }) }));
};
export default Breadcrumb;
