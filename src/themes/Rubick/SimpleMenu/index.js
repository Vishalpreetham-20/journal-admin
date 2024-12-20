import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "@/assets/css/themes/rubick/side-nav.css";
import { Transition } from "react-transition-group";
import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { selectMenu } from "@/stores/menuSlice";
import { useAppSelector } from "@/stores/hooks";
import { linkTo, nestedMenu, enter, leave } from "./simple-menu";
import Lucide from "@/components/Base/Lucide";
import Tippy from "@/components/Base/Tippy";
import logoUrl from "@/assets/images/logo.svg";
import clsx from "clsx";
import TopBar from "@/components/Themes/Rubick/TopBar";
import MobileMenu from "@/components/MobileMenu";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [formattedMenu, setFormattedMenu] = useState([]);
    const menuStore = useAppSelector(selectMenu("simple-menu"));
    const menu = () => nestedMenu(menuStore, location);
    useEffect(() => {
        setFormattedMenu(menu());
    }, [menuStore, location.pathname]);
    return (_jsxs("div", { className: clsx([
            "rubick px-5 sm:px-8 py-5",
            "before:content-[''] before:bg-gradient-to-b before:from-theme-1 before:to-theme-2 dark:before:from-darkmode-800 dark:before:to-darkmode-800 before:fixed before:inset-0 before:z-[-1]",
        ]), children: [_jsx(MobileMenu, {}), _jsxs("div", { className: "flex mt-[4.7rem] md:mt-0", children: [_jsxs("nav", { className: "side-nav side-nav--simple pr-5 pb-16 overflow-x-hidden hidden md:block w-[80px]", children: [_jsx(Link, { to: "/", className: "flex items-center pt-4 pl-5 intro-x", children: _jsx("img", { alt: "Midone Tailwind HTML Admin Template", className: "w-6", src: logoUrl }) }), _jsx("div", { className: "my-6 side-nav__divider" }), _jsx("ul", { children: formattedMenu.map((menu, menuKey) => menu == "divider" ? (_jsx("li", { className: "my-6 side-nav__divider" }, menuKey)) : (_jsxs("li", { children: [_jsxs(Tippy, { as: "a", content: menu.title, options: {
                                                placement: "left",
                                            }, href: menu.subMenu ? "#" : menu.pathname, onClick: (event) => {
                                                event.preventDefault();
                                                linkTo(menu, navigate);
                                                setFormattedMenu([...formattedMenu]);
                                            }, className: clsx([
                                                menu.active ? "side-menu side-menu--active" : "side-menu",
                                            ]), children: [_jsx("div", { className: "side-menu__icon", children: _jsx(Lucide, { icon: menu.icon }) }), _jsxs("div", { className: "side-menu__title", children: [menu.title, menu.subMenu && (_jsx("div", { className: clsx([
                                                                "side-menu__sub-icon",
                                                                menu.activeDropdown && "transform rotate-180",
                                                            ]), children: _jsx(Lucide, { icon: "ChevronDown" }) }))] })] }), menu.subMenu && (_jsx(Transition, { in: menu.activeDropdown, onEnter: enter, onExit: leave, timeout: 300, children: _jsx("ul", { className: clsx({
                                                    "side-menu__sub-open": menu.activeDropdown,
                                                }), children: menu.subMenu.map((subMenu, subMenuKey) => (_jsxs("li", { children: [_jsxs(Tippy, { as: "a", content: subMenu.title, options: {
                                                                placement: "left",
                                                            }, href: subMenu.subMenu ? "#" : subMenu.pathname, onClick: (event) => {
                                                                event.preventDefault();
                                                                linkTo(subMenu, navigate);
                                                                setFormattedMenu([...formattedMenu]);
                                                            }, className: clsx([
                                                                subMenu.active
                                                                    ? "side-menu side-menu--active"
                                                                    : "side-menu",
                                                            ]), children: [_jsx("div", { className: "side-menu__icon", children: _jsx(Lucide, { icon: subMenu.icon }) }), _jsxs("div", { className: "side-menu__title", children: [subMenu.title, subMenu.subMenu && (_jsx("div", { className: clsx([
                                                                                "side-menu__sub-icon",
                                                                                subMenu.activeDropdown &&
                                                                                    "transform rotate-180",
                                                                            ]), children: _jsx(Lucide, { icon: "ChevronDown" }) }))] })] }), subMenu.subMenu && (_jsx(Transition, { in: subMenu.activeDropdown, onEnter: enter, onExit: leave, timeout: 300, children: _jsx("ul", { className: clsx({
                                                                    "side-menu__sub-open": subMenu.activeDropdown,
                                                                }), children: subMenu.subMenu.map((lastSubMenu, lastSubMenuKey) => (_jsx("li", { children: _jsxs(Tippy, { as: "a", content: lastSubMenu.title, options: {
                                                                            placement: "left",
                                                                        }, href: lastSubMenu.subMenu
                                                                            ? "#"
                                                                            : lastSubMenu.pathname, onClick: (event) => {
                                                                            event.preventDefault();
                                                                            linkTo(lastSubMenu, navigate);
                                                                            setFormattedMenu([
                                                                                ...formattedMenu,
                                                                            ]);
                                                                        }, className: clsx([
                                                                            lastSubMenu.active
                                                                                ? "side-menu side-menu--active"
                                                                                : "side-menu",
                                                                        ]), children: [_jsx("div", { className: "side-menu__icon", children: _jsx(Lucide, { icon: lastSubMenu.icon }) }), _jsx("div", { className: "side-menu__title", children: lastSubMenu.title })] }) }, lastSubMenuKey))) }) }))] }, subMenuKey))) }) }))] }, menuKey))) })] }), _jsxs("div", { className: "rounded-[30px] min-w-0 min-h-screen flex-1 pb-10 bg-slate-100 dark:bg-darkmode-700 px-4 md:px-[22px] max-w-full md:max-w-auto before:content-[''] before:w-full before:h-px before:block", children: [_jsx(TopBar, {}), _jsx(Outlet, {})] })] })] }));
}
export default Main;
