import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "@/assets/css/themes/icewall/side-nav.css";
import { Transition } from "react-transition-group";
import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { selectMenu } from "@/stores/menuSlice";
import { useAppSelector } from "@/stores/hooks";
import { linkTo, nestedMenu, enter, leave } from "./side-menu";
import Tippy from "@/components/Base/Tippy";
import Lucide from "@/components/Base/Lucide";
import clsx from "clsx";
import TopBar from "@/components/Themes/Icewall/TopBar";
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
            "icewall px-5 sm:px-8 py-5 relative",
            "after:content-[''] after:bg-gradient-to-b after:from-theme-1 after:to-theme-2 dark:after:from-darkmode-800 dark:after:to-darkmode-800 after:fixed after:inset-0 after:z-[-2]",
        ]), children: [_jsx(MobileMenu, {}), _jsx(TopBar, {}), _jsx("div", { className: clsx([
                    "wrapper relative",
                    "before:content-[''] before:z-[-1] before:translate-y-[35px] before:opacity-0 before:w-[95%] before:rounded-[1.3rem] before:bg-white/10 before:h-full before:-mt-4 before:absolute before:mx-auto before:inset-x-0 before:dark:bg-darkmode-400/50",
                ]), children: _jsxs("div", { className: clsx([
                        "wrapper-box bg-gradient-to-b from-theme-1 to-theme-2 flex rounded-[1.3rem] -mt-[7px] md:mt-0 dark:from-darkmode-400 dark:to-darkmode-400 translate-y-[35px]",
                        "before:block before:absolute before:inset-0 before:bg-black/[0.15] before:rounded-[1.3rem] before:z-[-1]",
                    ]), children: [_jsx("nav", { className: "side-nav hidden md:block w-[100px] xl:w-[250px] px-5 pt-8 pb-16 overflow-x-hidden", children: _jsx("ul", { children: formattedMenu.map((menu, menuKey) => menu == "divider" ? (_jsx("li", { className: "my-6 side-nav__divider" }, menuKey)) : (_jsxs("li", { children: [_jsxs(Tippy, { as: "a", content: menu.title, options: {
                                                placement: "right",
                                            }, disable: windowWidth > 1260, href: menu.subMenu ? "#" : menu.pathname, onClick: (event) => {
                                                event.preventDefault();
                                                linkTo(menu, navigate);
                                                setFormattedMenu([...formattedMenu]);
                                            }, className: clsx([
                                                menu.active
                                                    ? "side-menu side-menu--active"
                                                    : "side-menu",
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
                                                                        ]), children: [_jsx("div", { className: "side-menu__icon", children: _jsx(Lucide, { icon: lastSubMenu.icon }) }), _jsx("div", { className: "side-menu__title", children: lastSubMenu.title })] }) }, lastSubMenuKey))) }) }))] }, subMenuKey))) }) }))] }, menuKey))) }) }), _jsx("div", { className: "md:max-w-auto min-h-screen min-w-0 max-w-full flex-1 rounded-[1.3rem] bg-slate-100 px-4 pb-10 shadow-sm before:block before:h-px before:w-full before:content-[''] dark:bg-darkmode-700 md:px-[22px]", children: _jsx(Outlet, {}) })] }) })] }));
}
export default Main;
