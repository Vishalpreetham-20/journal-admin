import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { selectColorScheme, setColorScheme, } from "@/stores/colorSchemeSlice";
import { selectTheme, setTheme, setLayout } from "@/stores/themeSlice";
import { selectDarkMode, setDarkMode } from "@/stores/darkModeSlice";
import { Slideover } from "@/components/Base/Headless";
import Lucide from "@/components/Base/Lucide";
import { useState } from "react";
import clsx from "clsx";
function Main() {
    const dispatch = useAppDispatch();
    const [themeSwitcherSlideover, setThemeSwitcherSlideover] = useState(false);
    const activeTheme = useAppSelector(selectTheme);
    const activeColorScheme = useAppSelector(selectColorScheme);
    const activeDarkMode = useAppSelector(selectDarkMode);
    const switchTheme = (theme) => {
        dispatch(setTheme(theme));
    };
    const switchLayout = (layout) => {
        dispatch(setLayout(layout));
    };
    const setColorSchemeClass = () => {
        const el = document.querySelectorAll("html")[0];
        el.setAttribute("class", activeColorScheme);
        activeDarkMode && el.classList.add("dark");
    };
    const switchColorScheme = (colorScheme) => {
        dispatch(setColorScheme(colorScheme));
        setColorSchemeClass();
    };
    setColorSchemeClass();
    const setDarkModeClass = () => {
        const el = document.querySelectorAll("html")[0];
        activeDarkMode ? el.classList.add("dark") : el.classList.remove("dark");
    };
    const switchDarkMode = (darkMode) => {
        dispatch(setDarkMode(darkMode));
        setDarkModeClass();
    };
    setDarkModeClass();
    const themes = [
        "rubick",
        "icewall",
        "tinker",
        "enigma",
    ];
    const layouts = [
        "side-menu",
        "simple-menu",
        "top-menu",
    ];
    const colorSchemes = [
        "default",
        "theme-1",
        "theme-2",
        "theme-3",
        "theme-4",
    ];
    const themeImages = import.meta.glob("/src/assets/images/themes/*.{jpg,jpeg,png,svg}", { eager: true });
    const layoutImages = import.meta.glob("/src/assets/images/layouts/*.{jpg,jpeg,png,svg}", { eager: true });
    return (_jsxs("div", { children: [_jsx(Slideover, { open: themeSwitcherSlideover, onClose: () => {
                    setThemeSwitcherSlideover(false);
                }, children: _jsxs(Slideover.Panel, { className: "w-72 rounded-[0.75rem_0_0_0.75rem/1.1rem_0_0_1.1rem]", children: [_jsx("a", { href: "", className: "focus:outline-none hover:bg-white/10 bg-white/5 transition-all hover:rotate-180 absolute inset-y-0 left-0 right-auto flex items-center justify-center my-auto -ml-[60px] sm:-ml-[105px] border rounded-full text-white/90 w-8 h-8 sm:w-14 sm:h-14 border-white/90 hover:scale-105", onClick: (e) => {
                                e.preventDefault();
                                setThemeSwitcherSlideover(false);
                            }, children: _jsx(Lucide, { className: "w-3 h-3 sm:w-8 sm:h-8 stroke-[1]", icon: "X" }) }), _jsx(Slideover.Description, { className: "p-0", children: _jsxs("div", { className: "flex flex-col", children: [_jsxs("div", { className: "px-8 pt-6 pb-8", children: [_jsx("div", { className: "text-base font-medium", children: "Templates" }), _jsx("div", { className: "text-slate-500 mt-0.5", children: "Choose your templates" }), _jsx("div", { className: "grid grid-cols-2 mt-5 gap-y-3.5 gap-x-5", children: themes.map((theme, themeKey) => (_jsxs("div", { children: [_jsx("div", { onClick: () => switchTheme(theme), className: clsx([
                                                                "h-28 cursor-pointer bg-slate-50 box p-1",
                                                                activeTheme.name == theme &&
                                                                    "border-2 border-theme-1/60",
                                                            ]), children: _jsx("div", { className: "w-full h-full overflow-hidden rounded-md", children: themeImages[`/src/assets/images/themes/${theme}.png`] !== undefined && (_jsx("img", { className: "w-full h-full", src: themeImages[`/src/assets/images/themes/${theme}.png`].default })) }) }), _jsx("div", { className: "mt-2.5 capitalize text-center text-xs", children: theme })] }, themeKey))) })] }), _jsx("div", { className: "border-b border-dashed" }), _jsxs("div", { className: "px-8 pt-6 pb-8", children: [_jsx("div", { className: "text-base font-medium", children: "Layouts" }), _jsx("div", { className: "text-slate-500 mt-0.5", children: "Choose your layout" }), _jsx("div", { className: "mt-5 grid grid-cols-3 gap-x-5 gap-y-3.5", children: layouts.map((layout, layoutKey) => (_jsxs("div", { children: [_jsx("div", { onClick: () => switchLayout(layout), className: clsx([
                                                                "h-24 cursor-pointer bg-slate-50 box p-1",
                                                                activeTheme.layout == layout &&
                                                                    "border-2 border-theme-1/60",
                                                            ]), children: _jsx("div", { className: "w-full h-full overflow-hidden rounded-md", children: layoutImages[`/src/assets/images/layouts/${layout}.png`] !== undefined && (_jsx("img", { className: "w-full h-full", src: layoutImages["/src/assets/images/layouts/" +
                                                                        layout +
                                                                        ".png"].default })) }) }), _jsx("div", { className: "mt-2.5 capitalize text-center text-xs", children: layout.replace("-", " ") })] }, layoutKey))) })] }), _jsx("div", { className: "border-b border-dashed" }), _jsxs("div", { className: "px-8 pt-6 pb-8", children: [_jsx("div", { className: "text-base font-medium", children: "Color Schemes" }), _jsx("div", { className: "text-slate-500 mt-0.5", children: "Choose your color schemes" }), _jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3.5 mt-5", children: colorSchemes.map((colorScheme, colorKey) => (_jsx("div", { children: _jsx("div", { onClick: () => switchColorScheme(colorScheme), className: clsx([
                                                            "h-12 cursor-pointer bg-slate-50 box rounded-full p-1 border-slate-300/80",
                                                            activeColorScheme == colorScheme &&
                                                                "border-2 border-theme-1/60",
                                                        ]), children: _jsx("div", { className: "h-full overflow-hidden rounded-full", children: _jsxs("div", { className: "flex items-center h-full gap-1 -mx-2", children: [_jsx("div", { className: clsx([
                                                                            "w-1/2 h-[140%] bg-theme-1 rotate-12",
                                                                            colorScheme,
                                                                        ]) }), _jsx("div", { className: clsx([
                                                                            "w-1/2 h-[140%] bg-theme-2 rotate-12",
                                                                            colorScheme,
                                                                        ]) })] }) }) }) }, colorKey))) })] }), _jsx("div", { className: "border-b border-dashed" }), _jsxs("div", { className: "px-8 pt-6 pb-8", children: [_jsx("div", { className: "text-base font-medium", children: "Appearance" }), _jsx("div", { className: "mt-0.5 text-slate-500", children: "Choose your appearance" }), _jsxs("div", { className: "mt-5 grid grid-cols-2 gap-3.5", children: [_jsxs("div", { children: [_jsx("a", { onClick: () => switchDarkMode(false), className: clsx([
                                                                    "h-12 cursor-pointer bg-slate-50 box p-1 border-slate-300/80 block",
                                                                    "[&.active]:border-2 [&.active]:border-theme-1/60",
                                                                    !activeDarkMode ? "active" : "",
                                                                ]), children: _jsx("div", { className: "h-full overflow-hidden rounded-md bg-slate-200" }) }), _jsx("div", { className: "mt-2.5 text-center text-xs capitalize", children: "Light" })] }), _jsxs("div", { children: [_jsx("a", { onClick: () => switchDarkMode(true), className: clsx([
                                                                    "h-12 cursor-pointer bg-slate-50 box p-1 border-slate-300/80 block",
                                                                    "[&.active]:border-2 [&.active]:border-theme-1/60",
                                                                    activeDarkMode ? "active" : "",
                                                                ]), children: _jsx("div", { className: "h-full overflow-hidden rounded-md bg-slate-900" }) }), _jsx("div", { className: "mt-2.5 text-center text-xs capitalize", children: "Dark" })] })] })] })] }) })] }) }), _jsx("div", { onClick: (event) => {
                    event.preventDefault();
                    setThemeSwitcherSlideover(true);
                }, className: "fixed bottom-0 right-0 z-50 flex items-center justify-center mb-5 mr-5 text-white rounded-full shadow-lg cursor-pointer w-14 h-14 bg-theme-1", children: _jsx(Lucide, { className: "w-5 h-5 animate-spin", icon: "Settings" }) })] }));
}
export default Main;
