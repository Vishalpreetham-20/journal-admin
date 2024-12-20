import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import Lucide from "@/components/Base/Lucide";
import Breadcrumb from "@/components/Base/Breadcrumb";
import { Menu, Popover } from "@/components/Base/Headless";
import fakerData from "@/utils/faker";
import _ from "lodash";
import clsx from "clsx";
import { useSelector } from "react-redux";
import { useNavigate, Link } from 'react-router-dom';
import NoImage from "../../../../assets/images/noimage.png";
function Main() {
    const userData = useSelector((state) => (state.auth.login_user?.user != undefined) ? state.auth.login_user?.user : {});
    const navigate = useNavigate();
    const [searchDropdown, setSearchDropdown] = useState(false);
    const showSearchDropdown = () => {
        setSearchDropdown(true);
    };
    const hideSearchDropdown = () => {
        setSearchDropdown(false);
    };
    const logout = () => {
        localStorage.removeItem('userData');
        window.location.href = "/login";
    };
    return (_jsx(_Fragment, { children: _jsxs("div", { className: "h-[67px] z-[51] flex items-center relative border-b border-slate-200", children: [_jsxs(Breadcrumb, { className: "hidden mr-auto -intro-x sm:flex", children: [_jsx(Breadcrumb.Link, { to: "/", children: "Application" }), _jsx(Breadcrumb.Link, { to: "/", active: true, children: "JOURNALS ADMIN" })] }), _jsxs(Popover, { className: "mr-auto intro-x sm:mr-6", children: [_jsx(Popover.Button, { className: "\n              relative text-slate-600 outline-none block\n              before:content-[''] before:w-[8px] before:h-[8px] before:rounded-full before:absolute before:top-[-2px] before:right-0 before:bg-danger\n            ", children: _jsx(Lucide, { icon: "Bell", className: "w-5 h-5 dark:text-slate-500" }) }), _jsxs(Popover.Panel, { className: "w-[280px] sm:w-[350px] p-5 mt-2", children: [_jsx("div", { className: "mb-5 font-medium", children: "Notifications" }), _.take(fakerData, 5).map((faker, fakerKey) => (_jsxs("div", { className: clsx([
                                        "cursor-pointer relative flex items-center",
                                        { "mt-5": fakerKey },
                                    ]), children: [_jsxs("div", { className: "relative flex-none w-12 h-12 mr-1 image-fit", children: [_jsx("img", { alt: "Midone Tailwind HTML Admin Template", className: "rounded-full", src: faker.photos[0] }), _jsx("div", { className: "absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full bg-success dark:border-darkmode-600" })] }), _jsxs("div", { className: "ml-2 overflow-hidden", children: [_jsxs("div", { className: "flex items-center", children: [_jsx("a", { href: "", className: "mr-5 font-medium truncate", children: faker.users[0].name }), _jsx("div", { className: "ml-auto text-xs text-slate-400 whitespace-nowrap", children: faker.times[0] })] }), _jsx("div", { className: "w-full truncate text-slate-500 mt-0.5", children: faker.news[0].shortContent })] })] }, fakerKey)))] })] }), _jsxs(Menu, { children: [_jsx(Menu.Button, { className: "block w-8 h-8 overflow-hidden rounded-full shadow-lg image-fit zoom-in intro-x", children: _jsx("img", { alt: "Midone Tailwind HTML Admin Template", src: NoImage }) }), _jsxs(Menu.Items, { className: "w-56 mt-px text-white bg-primary", children: [_jsxs(Menu.Header, { className: "font-normal", children: [_jsx("div", { className: "font-medium", children: userData?.name }), _jsx("div", { className: "text-xs text-white/70 mt-0.5 dark:text-slate-500", children: userData?.role.toUpperCase() })] }), _jsx(Menu.Divider, { className: "bg-white/[0.08]" }), _jsx(Link, { to: "/profile", children: _jsxs(Menu.Item, { className: "hover:bg-white/5", children: [_jsx(Lucide, { icon: "User", className: "w-4 h-4 mr-2" }), " Profile"] }) }), _jsx(Link, { to: "/change-password", children: _jsxs(Menu.Item, { className: "hover:bg-white/5", children: [_jsx(Lucide, { icon: "Lock", className: "w-4 h-4 mr-2" }), " Change Password"] }) }), _jsx(Menu.Divider, { className: "bg-white/[0.08]" }), _jsxs(Menu.Item, { className: "hover:bg-white/5", onClick: logout, children: [_jsx(Lucide, { icon: "ToggleRight", className: "w-4 h-4 mr-2" }), " Logout"] })] })] })] }) }));
}
export default Main;
