import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "@/assets/css/themes/enigma/side-nav.css";
import { Transition } from "react-transition-group";
import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { selectMenu } from "@/stores/menuSlice";
import { useAppSelector } from "@/stores/hooks";
import { linkTo, nestedMenu, enter, leave } from "./side-menu";
import Tippy from "@/components/Base/Tippy";
import Lucide from "@/components/Base/Lucide";
import clsx from "clsx";
import TopBar from "@/components/Themes/Enigma/TopBar";
import MobileMenu from "@/components/MobileMenu";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [formattedMenu, setFormattedMenu] = useState([]);
    const menuStore = useAppSelector(selectMenu("side-menu"));
    const sideMenu = () => nestedMenu(menuStore, location);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    useEffect(() => {
        setFormattedMenu(sideMenu());
        window.addEventListener("resize", () => {
            setWindowWidth(window.innerWidth);
        });
    }, [menuStore, location.pathname]);
    return (_jsxs("div", { className: clsx([
            "enigma py-5 px-5 md:py-0 sm:px-8 md:px-0",
            "before:content-[''] before:bg-gradient-to-b before:from-theme-1 before:to-theme-2 dark:before:from-darkmode-800 dark:before:to-darkmode-800 md:before:bg-none md:bg-slate-200 md:dark:bg-darkmode-800 before:fixed before:inset-0 before:z-[-1]",
        ]), children: [_jsx(MobileMenu, {}), _jsx(TopBar, { layout: "side-menu" }), _jsxs("div", { className: "flex overflow-hidden", children: [_jsx("nav", { className: "side-nav w-[100px] xl:w-[260px] px-5 pb-16 overflow-x-hidden z-50 pt-32 -mt-4 hidden md:block", children: _jsx("ul", { children: formattedMenu.map((menu, menuKey) => menu == "divider" ? (_jsx("li", { className: "my-6 side-nav__divider" }, menuKey)) : (_jsxs("li", { children: [_jsxs(Tippy, { as: "a", content: menu.title, options: {
                                            placement: "right",
                                        }, disable: windowWidth > 1260, href: menu.subMenu ? "#" : menu.pathname, onClick: (event) => {
                                            event.preventDefault();
                                            linkTo(menu, navigate);
                                            setFormattedMenu([...formattedMenu]);
                                        }, className: clsx([
                                            menu.active ? "side-menu side-menu--active" : "side-menu",
                                        ]), children: [_jsx("div", { className: "side-menu__icon", children: _jsx(Lucide, { icon: menu.icon }) }), _jsxs("div", { className: "side-menu__title", children: [menu.title, menu.subMenu && (_jsx("div", { className: clsx([
                                                            "side-menu__sub-icon",
                                                            { "transform rotate-180": menu.activeDropdown },
                                                        ]), children: _jsx(Lucide, { icon: "ChevronDown" }) }))] })] }), menu.subMenu && (_jsx(Transition, { in: menu.activeDropdown, onEnter: enter, onExit: leave, timeout: 300, children: _jsx("ul", { className: clsx({
                                                "side-menu__sub-open": menu.activeDropdown,
                                            }), children: menu.subMenu.map((subMenu, subMenuKey) => (_jsxs("li", { children: [_jsxs(Tippy, { as: "a", content: subMenu.title, options: {
                                                            placement: "right",
                                                        }, disable: windowWidth > 1260, href: subMenu.subMenu ? "#" : subMenu.pathname, onClick: (event) => {
                                                            event.preventDefault();
                                                            linkTo(subMenu, navigate);
                                                            setFormattedMenu([...formattedMenu]);
                                                        }, className: clsx([
                                                            subMenu.active
                                                                ? "side-menu side-menu--active"
                                                                : "side-menu",
                                                        ]), children: [_jsx("div", { className: "side-menu__icon", children: _jsx(Lucide, { icon: subMenu.icon }) }), _jsxs("div", { className: "side-menu__title", children: [subMenu.title, subMenu.subMenu && (_jsx("div", { className: clsx([
                                                                            "side-menu__sub-icon",
                                                                            {
                                                                                "transform rotate-180": subMenu.activeDropdown,
                                                                            },
                                                                        ]), children: _jsx(Lucide, { icon: "ChevronDown" }) }))] })] }), subMenu.subMenu && (_jsx(Transition, { in: subMenu.activeDropdown, onEnter: enter, onExit: leave, timeout: 300, children: _jsx("ul", { className: clsx({
                                                                "side-menu__sub-open": subMenu.activeDropdown,
                                                            }), children: subMenu.subMenu.map((lastSubMenu, lastSubMenuKey) => (_jsx("li", { children: _jsxs(Tippy, { as: "a", content: lastSubMenu.title, options: {
                                                                        placement: "right",
                                                                    }, disable: windowWidth > 1260, href: lastSubMenu.subMenu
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
                                                                    ]), children: [_jsx("div", { className: "side-menu__icon", children: _jsx(Lucide, { icon: lastSubMenu.icon }) }), _jsx("div", { className: "side-menu__title", children: lastSubMenu.title })] }) }, lastSubMenuKey))) }) }))] }, subMenuKey))) }) }))] }, menuKey))) }) }), _jsx("div", { className: clsx([
                            "max-w-full md:max-w-none rounded-[30px] md:rounded-none px-4 md:px-[22px] min-w-0 min-h-screen bg-slate-100 flex-1 md:pt-20 pb-10 mt-5 md:mt-1 relative dark:bg-darkmode-700",
                            "before:content-[''] before:w-full before:h-px before:block",
                        ]), children: _jsx(Outlet, {}) })] })] }));
}
export default Main;
