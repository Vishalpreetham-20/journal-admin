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
import journalHighlightReducer from "./journalHighlight/journalHighlightReducer";
import articleReducer from "./articles/articleReducer";
import articlePreviewReducer from "./articlePreview/articlePreviewReducer";
import advertisementBannerreducer from "./advertisementBanner/advertisementBannerreducer";
import newscontentreducer from "./newscontent/newscontentreducer";
import dashboardReducer from "./dashboard/dashboardReducer";
import fullTextReducer from "./fulltext/fullTextReducer";
import fullTextHeadingReducer from "./fullTextHeading/fullTextHeadingreducer";
import Authorreducer from "./author/authorreducer";
import userReducer from "./users/userReducer";
import PagemenuReducer from "./Pagemenu/PagemenuReducer";
import onlineSubmitArticlesReducer from "./onlineSubmitArticles/onlineSubmitArticlesReducer";
import articleInPressAndArchiveReducer from "./articleInPressAndArchive/articleInPressAndArchiveReducer";

import transactionReducer from "./transactions/transactionsReducer";

export const store = configureStore({
  reducer: {
    darkMode: darkModeReducer,
    colorScheme: colorSchemeReducer,
    menu: menuReducer,
    theme: themeReducer,
    auth: authReducer,
    journals : journalReducer,
    journalclassification : journalClassificationReducer,
    transaction : transactionReducer,
    editorialBoard : editorialBoardReducer,
    allpage : allpagereducer,
    articleType : articleTypeReducer,
    article : articleReducer,
    articlePreview : articlePreviewReducer,
    articleVolumeissue : articleVolumeissueReducer,
    yearwisePublishedArticle : yearwisePublishedArticleReducer,
    journalHighlight : journalHighlightReducer,
    advertisementBanner : advertisementBannerreducer,
    fullText : fullTextReducer,
    author : Authorreducer,
    fullTextHeading : fullTextHeadingReducer,
    newscontent : newscontentreducer,
    dashboard : dashboardReducer,
    user : userReducer,
    onlinesubmitarticle : onlineSubmitArticlesReducer,
    pagemenu : PagemenuReducer,
    articlePressArchive : articleInPressAndArchiveReducer,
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


