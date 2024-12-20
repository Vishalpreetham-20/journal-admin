import { createSlice } from "@reduxjs/toolkit";
import sideMenu from "@/main/side-menu";
import simpleMenu from "@/main/simple-menu";
import topMenu from "@/main/top-menu";
const initialState = {
    menu: [],
};
export const menuSlice = createSlice({
    name: "menu",
    initialState,
    reducers: {},
});
export const selectMenu = (layout) => (state) => {
    if (layout == "top-menu") {
        return topMenu;
    }
    if (layout == "simple-menu") {
        return simpleMenu;
    }
    return sideMenu;
};
export default menuSlice.reducer;
