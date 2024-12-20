import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "@/assets/css/themes/enigma/top-nav.css";
import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { selectMenu } from "@/stores/menuSlice";
import { useAppSelector } from "@/stores/hooks";
import { linkTo, nestedMenu } from "./top-menu";
import Lucide from "@/components/Base/Lucide";
import clsx from "clsx";
import TopBar from "@/components/Themes/Enigma/TopBar";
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
            "enigma py-5 px-5 md:py-0 sm:px-8 md:px-0",
            "before:content-[''] before:bg-gradient-to-b before:from-theme-1 before:to-theme-2 dark:before:from-darkmode-800 dark:before:to-darkmode-800 md:before:bg-none md:bg-slate-200 md:dark:bg-darkmode-800 before:fixed before:inset-0 before:z-[-1]",
        ]), children: [_jsx(MobileMenu, {}), _jsx(TopBar, { layout: "top-menu" }), _jsx("nav", { className: "relative z-50 hidden pt-32 -mt-4 top-nav md:block", children: _jsx("ul", { className: "flex flex-wrap px-6 xl:px-[50px]", children: formattedMenu.map((menu, menuKey) => menu != "divider" && (_jsxs("li", { children: [_jsxs("a", { href: menu.subMenu ? "#" : menu.pathname, className: clsx([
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
                    "max-w-full md:max-w-none rounded-[30px] md:rounded-[35px_35px_0_0] px-4 md:px-[22px] min-w-0 min-h-screen bg-slate-100 flex-1 pb-10 mt-5 relative dark:bg-darkmode-700",
                    "before:content-[''] before:w-full before:h-px before:block",
                ]), children: _jsx(Outlet, {}) })] }));
}
export default Main;
