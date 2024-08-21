import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import darkModeReducer from "./darkModeSlice";
import colorSchemeReducer from "./colorSchemeSlice";
import menuReducer from "./menuSlice";
import themeReducer from "./themeSlice";
import authReducer from "./auth/authReducer";
import journalReducer from "./journals/journalReducer";
import journalClassificationReducer from "./journalclassification/journalsClassificationReducer";
import editorialBoardReducer from "./editorialBoard/editorialBoardReducer";
import allpagereducer from "./allpage/allpagereducer";
import articleTypeReducer from "./articleTypes/articleTypeReducer";
import articleVolumeissueReducer from "./articleVolumeIssue/articleVolumeissueReducer";
import yearwisePublishedArticleReducer from "./YearwisePublishedArticle/yearwisePublishedArticleReducer";
import newscontentreducer from "./newscontent/newscontentreducer";
import dashboardReducer from "./dashboard/dashboardReducer";

export const store = configureStore({
  reducer: {
    darkMode: darkModeReducer,
    colorScheme: colorSchemeReducer,
    menu: menuReducer,
    theme: themeReducer,
    auth: authReducer,
    journals : journalReducer,
    journalclassification : journalClassificationReducer,
    editorialBoard : editorialBoardReducer,
    allpage : allpagereducer,
    articleType : articleTypeReducer,
    articleVolumeissue : articleVolumeissueReducer,
    yearwisePublishedArticle : yearwisePublishedArticleReducer,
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


