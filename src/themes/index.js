import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { selectTheme, getTheme, setTheme, themes, } from "@/stores/themeSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
function Main() {
    const dispatch = useAppDispatch();
    const theme = useAppSelector(selectTheme);
    const Component = getTheme(theme).component;
    const { search } = useLocation();
    const queryParams = new URLSearchParams(search);
    const switchTheme = (theme) => {
        dispatch(setTheme(theme));
    };
    useEffect(() => {
        if (queryParams.get("theme")) {
            const selectedTheme = themes.find((theme) => theme.name === queryParams.get("theme"));
            if (selectedTheme) {
                switchTheme(selectedTheme.name);
            }
        }
    }, []);
    return (_jsxs("div", { children: [_jsx(ThemeSwitcher, {}), _jsx(Component, {})] }));
}
export default Main;
