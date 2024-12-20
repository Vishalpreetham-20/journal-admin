import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "@/assets/css/themes/tinker/side-nav.css";
import { Transition } from "react-transition-group";
import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { selectMenu } from "@/stores/menuSlice";
import { useAppSelector } from "@/stores/hooks";
import { linkTo, nestedMenu, enter, leave } from "./side-menu";
import Tippy from "@/components/Base/Tippy";
import Lucide from "@/components/Base/Lucide";
import logoUrl from "@/assets/images/logo.svg";
import clsx from "clsx";
import TopBar from "@/components/Themes/Tinker/TopBar";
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
            "tinker md:bg-black/[0.15] dark:bg-transparent relative py-5 px-5 md:py-0 sm:px-8 md:px-0",
            "after:content-[''] after:bg-gradient-to-b after:from-theme-1 after:to-theme-2 dark:after:from-darkmode-800 dark:after:to-darkmode-800 after:fixed after:inset-0 after:z-[-2]",
        ]), children: [_jsx(MobileMenu, {}), _jsxs("div", { className: "flex mt-[4.7rem] md:mt-0 overflow-hidden", children: [_jsxs("nav", { className: "side-nav hidden md:block md:w-[100px] xl:w-[250px] px-5 pb-16 overflow-x-hidden z-10", children: [_jsxs(Link, { to: "/", className: "flex items-center pt-4 pl-5 mt-3 intro-x", children: [_jsx("img", { alt: "Tinker Tailwind HTML Admin Template", className: "w-6", src: logoUrl }), _jsx("span", { className: "hidden ml-3 text-lg text-white xl:block", children: "Tinker" })] }), _jsx("div", { className: "my-6 side-nav__divider" }), _jsx("ul", { children: formattedMenu.map((menu, menuKey) => menu == "divider" ? (_jsx("li", { className: "my-6 side-nav__divider" }, menuKey)) : (_jsxs("li", { children: [_jsxs(Tippy, { as: "a", content: menu.title, options: {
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
                                                                        ]), children: [_jsx("div", { className: "side-menu__icon", children: _jsx(Lucide, { icon: lastSubMenu.icon }) }), _jsx("div", { className: "side-menu__title", children: lastSubMenu.title })] }) }, lastSubMenuKey))) }) }))] }, subMenuKey))) }) }))] }, menuKey))) })] }), _jsxs("div", { className: clsx([
                            "rounded-[30px] md:rounded-[35px/50px_0px_0px_0px] min-w-0 min-h-screen max-w-full md:max-w-none bg-slate-100 flex-1 pb-10 px-4 md:px-6 relative md:ml-4 dark:bg-darkmode-700",
                            "before:content-[''] before:w-full before:h-px before:block",
                            "after:content-[''] after:z-[-1] after:rounded-[40px_0px_0px_0px] after:w-full after:inset-y-0 after:absolute after:left-0 after:bg-white/10 after:mt-8 after:-ml-4 after:dark:bg-darkmode-400/50 after:hidden md:after:block",
                        ]), children: [_jsx(TopBar, {}), _jsx(Outlet, {})] })] })] }));
}
export default Main;
