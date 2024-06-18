import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import darkModeReducer from "./darkModeSlice";
import colorSchemeReducer from "./colorSchemeSlice";
import menuReducer from "./menuSlice";
import themeReducer from "./themeSlice";
import authReducer from "./auth/authReducer";
import reporterReducer from "./reporters/reporterReducer";
import journalClassificationReducer from "./journalclassification/journalsClassificationReducer";
import editorialBoardReducer from "./editorialBoard/editorialBoardReducer";
import subcategoryreducer from "./subcategory/subcategoryreducer";
import newscontentreducer from "./newscontent/newscontentreducer";
import dashboardReducer from "./dashboard/dashboardReducer";

export const store = configureStore({
  reducer: {
    darkMode: darkModeReducer,
    colorScheme: colorSchemeReducer,
    menu: menuReducer,
    theme: themeReducer,
    auth: authReducer,
    reporter : reporterReducer,
    journalclassification : journalClassificationReducer,
    editorialBoard : editorialBoardReducer,
    subcategory : subcategoryreducer,
    newscontent : newscontentreducer,
    dashboard : dashboardReducer
  },
}); 

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;


