import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import "@/assets/css/vendors/simplebar.css";
import "@/assets/css/components/mobile-menu.css";
import { Transition } from "react-transition-group";
import { useState, useEffect, createRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toRaw } from "@/utils/helper";
import { selectMenu } from "@/stores/menuSlice";
import { selectTheme } from "@/stores/themeSlice";
import { useAppSelector } from "@/stores/hooks";
import { linkTo, nestedMenu, enter, leave } from "./mobile-menu";
import Lucide from "@/components/Base/Lucide";
import logoUrl from "@/assets/images/logo.svg";
import clsx from "clsx";
import SimpleBar from "simplebar";
function Main() {
    const navigate = useNavigate();
    const location = useLocation();
    const [formattedMenu, setFormattedMenu] = useState([]);
    const themeStore = useAppSelector(selectTheme);
    const menuStore = useAppSelector(selectMenu(themeStore.layout));
    const menu = () => nestedMenu(toRaw(menuStore), location);
    const [activeMobileMenu, setActiveMobileMenu] = useState(false);
    const scrollableRef = createRef();
    useEffect(() => {
        if (scrollableRef.current) {
            new SimpleBar(scrollableRef.current);
        }
        setFormattedMenu(menu());
    }, [menuStore, location.pathname]);
    return (_jsx(_Fragment, { children: _jsxs("div", { className: clsx([
                "mobile-menu group top-0 inset-x-0 fixed bg-theme-1/90 z-[60] border-b border-white/[0.08] dark:bg-darkmode-800/90 md:hidden",
                "before:content-[''] before:w-full before:h-screen before:z-10 before:fixed before:inset-x-0 before:bg-black/90 before:transition-opacity before:duration-200 before:ease-in-out",
                "before:invisible before:opacity-0",
                "[&.mobile-menu--active]:before:visible [&.mobile-menu--active]:before:opacity-100",
                activeMobileMenu && "mobile-menu--active",
            ]), children: [_jsxs("div", { className: "h-[70px] px-3 sm:px-8 flex items-center", children: [_jsx("a", { href: "", className: "flex mr-auto", children: _jsx("img", { alt: "Midone Tailwind HTML Admin Template", className: "w-6", src: logoUrl }) }), _jsx("a", { href: "#", onClick: (e) => e.preventDefault(), children: _jsx(Lucide, { icon: "BarChart2", className: "w-8 h-8 text-white transform -rotate-90", onClick: () => {
                                    setActiveMobileMenu(!activeMobileMenu);
                                } }) })] }), _jsxs("div", { ref: scrollableRef, className: clsx([
                        "h-screen z-20 top-0 left-0 w-[270px] -ml-[100%] bg-primary transition-all duration-300 ease-in-out dark:bg-darkmode-800",
                        "[&[data-simplebar]]:fixed [&_.simplebar-scrollbar]:before:bg-black/50",
                        "group-[.mobile-menu--active]:ml-0",
                    ]), children: [_jsx("a", { href: "#", onClick: (e) => e.preventDefault(), className: clsx([
                                "fixed top-0 right-0 mt-4 mr-4 transition-opacity duration-200 ease-in-out",
                                "invisible opacity-0",
                                "group-[.mobile-menu--active]:visible group-[.mobile-menu--active]:opacity-100",
                            ]), children: _jsx(Lucide, { icon: "XCircle", className: "w-8 h-8 text-white transform -rotate-90", onClick: () => {
                                    setActiveMobileMenu(!activeMobileMenu);
                                } }) }), _jsx("ul", { className: "py-2", children: formattedMenu.map((menu, menuKey) => menu == "divider" ? (_jsx("li", { className: "my-6 menu__divider" }, menuKey)) : (_jsxs("li", { children: [_jsxs("a", { href: menu.subMenu ? "#" : menu.pathname, className: clsx([
                                            menu.active ? "menu menu--active" : "menu",
                                        ]), onClick: (event) => {
                                            event.preventDefault();
                                            linkTo(menu, navigate, setActiveMobileMenu);
                                            setFormattedMenu([...formattedMenu]);
                                        }, children: [_jsx("div", { className: "menu__icon", children: _jsx(Lucide, { icon: menu.icon }) }), _jsxs("div", { className: "menu__title", children: [menu.title, menu.subMenu && (_jsx("div", { className: clsx([
                                                            "menu__sub-icon",
                                                            menu.activeDropdown && "transform rotate-180",
                                                        ]), children: _jsx(Lucide, { icon: "ChevronDown" }) }))] })] }), menu.subMenu && (_jsx(Transition, { in: menu.activeDropdown, onEnter: enter, onExit: leave, timeout: 300, children: _jsx("ul", { className: clsx({
                                                "menu__sub-open": menu.activeDropdown,
                                            }), children: menu.subMenu.map((subMenu, subMenuKey) => (_jsxs("li", { children: [_jsxs("a", { href: subMenu.subMenu ? "#" : subMenu.pathname, className: clsx([
                                                            subMenu.active ? "menu menu--active" : "menu",
                                                        ]), onClick: (event) => {
                                                            event.preventDefault();
                                                            linkTo(subMenu, navigate, setActiveMobileMenu);
                                                            setFormattedMenu([...formattedMenu]);
                                                        }, children: [_jsx("div", { className: "menu__icon", children: _jsx(Lucide, { icon: subMenu.icon }) }), _jsxs("div", { className: "menu__title", children: [subMenu.title, subMenu.subMenu && (_jsx("div", { className: clsx([
                                                                            "menu__sub-icon",
                                                                            subMenu.activeDropdown &&
                                                                                "transform rotate-180",
                                                                        ]), children: _jsx(Lucide, { icon: "ChevronDown" }) }))] })] }), subMenu.subMenu && (_jsx(Transition, { in: subMenu.activeDropdown, onEnter: enter, onExit: leave, timeout: 300, children: _jsx("ul", { className: clsx({
                                                                "menu__sub-open": subMenu.activeDropdown,
                                                            }), children: subMenu.subMenu.map((lastSubMenu, lastSubMenuKey) => (_jsx("li", { children: _jsxs("a", { href: lastSubMenu.subMenu
                                                                        ? "#"
                                                                        : lastSubMenu.pathname, className: clsx([
                                                                        lastSubMenu.active
                                                                            ? "menu menu--active"
                                                                            : "menu",
                                                                    ]), onClick: (event) => {
                                                                        event.preventDefault();
                                                                        linkTo(lastSubMenu, navigate, setActiveMobileMenu);
                                                                        setFormattedMenu([
                                                                            ...formattedMenu,
                                                                        ]);
                                                                    }, children: [_jsx("div", { className: "menu__icon", children: _jsx(Lucide, { icon: lastSubMenu.icon }) }), _jsx("div", { className: "menu__title", children: lastSubMenu.title })] }) }, lastSubMenuKey))) }) }))] }, subMenuKey))) }) }))] }, menuKey))) })] })] }) }));
}
export default Main;
