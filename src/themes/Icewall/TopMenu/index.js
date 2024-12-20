import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "@/assets/css/themes/icewall/top-nav.css";
import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { selectMenu } from "@/stores/menuSlice";
import { useAppSelector } from "@/stores/hooks";
import { linkTo, nestedMenu } from "./top-menu";
import Lucide from "@/components/Base/Lucide";
import clsx from "clsx";
import TopBar from "@/components/Themes/Icewall/TopBar";
import MobileMenu from "@/components/MobileMenu";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [formattedMenu, setFormattedMenu] = useState([]);
    const menuStore = useAppSelector(selectMenu("top-menu"));
    const topMenu = () => nestedMenu(menuStore, location);
    useEffect(() => {
        setFormattedMenu(topMenu());
    }, [menuStore, location.pathname]);
    return (_jsxs("div", { className: clsx([
            "icewall px-5 sm:px-8 py-5 relative",
            "after:content-[''] after:bg-gradient-to-b after:from-theme-1 after:to-theme-2 dark:after:from-darkmode-800 dark:after:to-darkmode-800 after:fixed after:inset-0 after:z-[-2]",
        ]), children: [_jsx(MobileMenu, {}), _jsx(TopBar, {}), _jsx("nav", { className: "top-nav relative z-50 -mt-2 hidden translate-y-[35px] opacity-0 md:block xl:-mt-[3px] xl:px-6 xl:pt-[12px]", children: _jsx("ul", { className: "h-[50px] flex flex-wrap", children: formattedMenu.map((menu, menuKey) => menu != "divider" && (_jsxs("li", { children: [_jsxs("a", { href: menu.subMenu ? "#" : menu.pathname, className: clsx([
                                    menu.active ? "top-menu top-menu--active" : "top-menu",
                                ]), onClick: (event) => {
                                    event.preventDefault();
                                    linkTo(menu, navigate);
                                }, children: [_jsx("div", { className: "top-menu__icon", children: _jsx(Lucide, { icon: menu.icon }) }), _jsxs("div", { className: "top-menu__title", children: [menu.title, menu.subMenu && (_jsx(Lucide, { className: "top-menu__sub-icon", icon: "ChevronDown" }))] })] }), menu.subMenu && (_jsx("ul", { children: menu.subMenu.map((subMenu, subMenuKey) => (_jsxs("li", { children: [_jsxs("a", { href: subMenu.subMenu ? "#" : subMenu.pathname, className: "top-menu", onClick: (event) => {
                                                event.preventDefault();
                                                linkTo(subMenu, navigate);
                                            }, children: [_jsx("div", { className: "top-menu__icon", children: _jsx(Lucide, { icon: subMenu.icon }) }), _jsxs("div", { className: "top-menu__title", children: [subMenu.title, subMenu.subMenu && (_jsx(Lucide, { "v-if": "subMenu.subMenu", className: "top-menu__sub-icon", icon: "ChevronDown" }))] })] }), subMenu.subMenu && (_jsx("ul", { "v-if": "subMenu.subMenu", className: clsx({
                                                "side-menu__sub-open": subMenu.activeDropdown,
                                            }), children: subMenu.subMenu.map((lastSubMenu, lastSubMenuKey) => (_jsx("li", { children: _jsxs("a", { href: lastSubMenu.subMenu
                                                        ? "#"
                                                        : lastSubMenu.pathname, className: "top-menu", onClick: (event) => {
                                                        event.preventDefault();
                                                        linkTo(lastSubMenu, navigate);
                                                    }, children: [_jsx("div", { className: "top-menu__icon", children: _jsx(Lucide, { icon: lastSubMenu.icon }) }), _jsx("div", { className: "top-menu__title", children: lastSubMenu.title })] }) }, lastSubMenuKey))) }))] }, subMenuKey))) }))] }, menuKey))) }) }), _jsx("div", { className: clsx([
                    "wrapper relative",
                    "before:content-[''] before:z-[-1] before:translate-y-[35px] before:opacity-0 before:w-[95%] before:rounded-[1.3rem] before:bg-transparent xl:before:bg-white/10 before:h-full before:-mt-4 before:absolute before:mx-auto before:inset-x-0 before:dark:bg-darkmode-400/50",
                ]), children: _jsx("div", { className: clsx([
                        "wrapper-box bg-transparent xl:bg-theme-1 flex rounded-[1.3rem] md:pt-[80px] -mt-[7px] md:-mt-[67px] xl:-mt-[62px] dark:bg-transparent xl:dark:bg-darkmode-400 translate-y-[35px]",
                        "before:hidden xl:before:block before:absolute before:inset-0 before:bg-black/[0.15] before:rounded-[1.3rem] before:z-[-1]",
                    ]), children: _jsx("div", { className: "px-4 md:px-[22px] max-w-full md:max-w-auto rounded-[1.3rem] flex-1 min-w-0 min-h-screen pb-10 shadow-sm bg-slate-100 dark:bg-darkmode-700 before:content-[''] before:w-full before:h-px before:block", children: _jsx(Outlet, {}) }) }) })] }));
}
export default Main;
