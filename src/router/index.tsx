import { Routes, Route, Navigate } from "react-router-dom";
import DashboardOverview1 from "../pages/DashboardOverview1";
import Journal from "../pages/journals/Journal";
import JournalAdd from "../pages/journals/JournalAdd";
import JournalEdit from '../pages/journals/JournalEdit';
import JournalHomeAdd from '../pages/journals/JournalHome/JournalHomeAdd';
import JournalEditorialPanelAdd from '../pages/journals/JournalEditorialPanel/JournalEditorialPanelAdd';
import JournalInstructionAuthorAdd from '../pages/journals/JournalInstructionAuthor/JournalInstructionAuthorAdd';
import JournalManuScriptAdd from '../pages/journals/JournalManuScript/JournalManuScriptAdd';
import JournalSpecialIssueAdd from '../pages/journals/JournalSpecialIssue/JournalSpecialIssueAdd';
import JournalContactAdd from '../pages/journals/JournalContact/JournalContactAdd';
import JournalAimsAndScopeAdd from '../pages/journals/JournalAimsAndScope/JournalAimsAndScopeAdd';
import JournalClassification from "../pages/JournalClassification";
import JournalClassificationAdd from "../pages/JournalClassificationAdd";
import JournalClassificationEdit from "../pages/JournalClassificationEdit";
import EditorialBoard from "../pages/EditorialBoard";
import EditorialBoardAdd from "../pages/EditorialBoardAdd";
import EditorialBoardEdit from "../pages/EditorialBoardEdit";
import AllPages from "../pages/AllPages";
import AllPageAdd from "../pages/AllPageAdd";
import AllPageEdit from "../pages/AllPageEdit";
import HomePage from "../pages/HomePage";
import SiteSetting from "../pages/SiteSetting";
import ArticlePreview from "../pages/Article/ArticlePreview";
import Abstract from "../pages/Article/Abstract";
import Article from "../pages/Article";
import ArticaleAdd from "../pages/Article/ArticleAdd";
import ArticleEdit from "../pages/Article/ArticleEdit";
import ArticleTypes from "../pages/ArticleTypes";
import ArticleTypesAdd from "../pages/ArticleTypes/ArticleTypesAdd";
import ArticleTypesEdit from "../pages/ArticleTypes/ArticleTypesEdit";
import ArticleVolumeAndIssue from "../pages/ArticleVolumeAndIssue";
import ArticleVolumeAndIssueAdd from "../pages/ArticleVolumeAndIssue/ArticleVolumeAndIssueAdd";
import ArticleVolumeAndIssueEdit from "../pages/ArticleVolumeAndIssue/ArticleVolumeAndIssueEdit";
import AddDOI from "../pages/Article/AddDOI";
import YearwisePublishedArticles from "../pages/YearwisePublishedAriticles";
import YearwisePublishedArticlersAdd from "../pages/YearwisePublishedAriticles/YearwisePublishedArticleAdd";
import YearwisePublishedArticleEdit from "../pages/YearwisePublishedAriticles/YearwisePublishedArticleEdit";
import JournalHighlight from "../pages/JournalHighlight";
import JournalHighlightAdd from "../pages/JournalHighlight/JournalHighlightAdd";
import JournalHighlightEdit from "../pages/JournalHighlight/JournalHighlightEdit";
import SpecialIssueAndAdvertisementBanner from "../pages/SpecialIssueAdvertisementBanner";
import SpecialIssueAndAdevertisementBannerAdd from "../pages/SpecialIssueAdvertisementBanner/SpecialIssueAdvertisementBannerAdd";
import SpecialIssueAndAdevertisementBannerEdit from "../pages/SpecialIssueAdvertisementBanner/SpecialIssueAdvertisementBannerEdit";
import FullText from "../pages/FullText";
import FullTextAdd from "../pages/FullText/FulltextAdd";
import FullTextEdit from "../pages/FullText/FulltextEdit";
import FullTextHeading from "../pages/FullText/FullTextHeading";
import FullTextHeadingAdd from "../pages/FullText/FullTextHeading/FullTextHeadingAdd";
import FullTextHeadingEdit from "../pages/FullText/FullTextHeading/FullTextHeadingEdit";
import UploadPdf from "../pages/Article/UploadPdf";
import Author from "../pages/Author";
import AuthorAdd from "../pages/Author/AuthorAdd";
import AuthorEdit from "../pages/Author/AuthorEdit";
import Html from "../pages/Article/Html";
import NewFormatConvert from "../pages/Article/newFormatConvert";
import QCApproval from "../pages/Article/QCApproval";
import Remarks from "../pages/Article/Remarks";

import NewsContent from "../pages/NewsContent";
import NewsContentAdd from "../pages/NewsContentAdd";
import NewsContentEdit from "../pages/NewsContentEdit";

import Dashboard from "../pages/ReporterPage/Dashboard";
import NewsContentReporter from "../pages/ReporterPage/NewsContent";
import NewsContentReporterAdd from "../pages/ReporterPage/NewsContentAdd";
import NewsContentReporterEdit from "../pages/ReporterPage/NewsContentEdit";

import SetAnchorId from "../pages/Author/SetAnchorId";
import ArticleInPressAndArchive from "../pages/Article/ArticleInPressAndArchive";

import User from "../pages/Users";
import OnlineSubmitArtcle from "../pages/onlineSubmitArticle";
import Pagemenu from "../pages/Pagemenu/PageMenuList";
import PagemenuAdd from "../pages/Pagemenu/PageMenuAdd";
import PagemenuUpdate from "../pages/Pagemenu/PageMenuUpdate";

import Transactions from '../pages/Transactions/index'
import TransactionView from '../pages/Transactions/transactionView'

import Profile from "../pages/ProfileOverview2";
import ChangePassword from "../pages/ChangePassword";
import Login from "../pages/Login";
import ErrorPage from "../pages/ErrorPage";
import { useSelector } from "react-redux";
import { RootState } from "@/stores/store";

import Layout from "../themes";

function Router() {
  const isAuthenticated = useSelector((state: RootState) => state.auth.login_user?.accessToken !== undefined);
  const role = useSelector((state: RootState) => state.auth.login_user?.user.role);

  const isAdmin = isAuthenticated && role === "admin";
  const isReporter = isAuthenticated && role === "reporter";

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
      <Route
        path="/"
        element={isAuthenticated ? (
          isAdmin || isReporter ? <Layout /> : <Navigate to="/login" />
        ) : (
          <Navigate to="/login" />
        )}
      >

        {isAdmin && (
          <>
            <Route index element={<DashboardOverview1 />} />
            <Route path="journals" element={<Journal />} />
            <Route path="journal-add" element={<JournalAdd />} />
            <Route path="journal-edit" element={<JournalEdit />} />
            <Route path="journal-home-add" element={<JournalHomeAdd />} />
            <Route path="journal-editoral-panel-add" element={<JournalEditorialPanelAdd />} />
            <Route path="journal-instruction-author" element={<JournalInstructionAuthorAdd />} />
            <Route path="journal-manuscript-add" element={<JournalManuScriptAdd />} />
            <Route path="journal-special-issue-add" element={<JournalSpecialIssueAdd />} />
            <Route path="journal-contact-add" element={<JournalContactAdd />} />
            <Route path="journal-aims-and-scope" element={<JournalAimsAndScopeAdd />} />
            <Route path="journalclassification" element={<JournalClassification />} />
            <Route path="journal-classification-add" element={<JournalClassificationAdd />} />
            <Route path="journal-classification-edit" element={<JournalClassificationEdit />} />
            <Route path="editorialBoard" element={<EditorialBoard />} />
            <Route path="editorialBoard-add" element={<EditorialBoardAdd />} />
            <Route path="editorialBoard-edit" element={<EditorialBoardEdit />} />
            <Route path="all-page" element={<AllPages />} />
            <Route path="all-page-add" element={<AllPageAdd />} />
            <Route path="all-page-edit" element={<AllPageEdit />} />
            <Route path="home-page" element={<HomePage />} />
            <Route path="site-setting" element={<SiteSetting />} />
            <Route path="article-list" element={<Article />} />
            <Route path="article-in-press-and-archive" element={<ArticleInPressAndArchive />} />
            <Route path="article-preview" element={<ArticlePreview />} />
            <Route path="abstract" element={<Abstract />} />
            <Route path="article-add" element={<ArticaleAdd />} />
            <Route path="article-edit" element={<ArticleEdit />} />
            <Route path="article-types-list" element={<ArticleTypes />} />
            <Route path="article-types-add" element={<ArticleTypesAdd />} />
            <Route path="article-types-edit" element={<ArticleTypesEdit />} />
            <Route path="articles-volume-and-issue" element={<ArticleVolumeAndIssue />} />
            <Route path="articles-volume-and-issue-add" element={<ArticleVolumeAndIssueAdd />} />
            <Route path="articles-volume-and-issue-edit" element={<ArticleVolumeAndIssueEdit />} />
            <Route path="articles-add-doi" element={<AddDOI />} />
            <Route path="year-wise-published-articles" element={<YearwisePublishedArticles />} />
            <Route path="year-wise-published-article-add" element={<YearwisePublishedArticlersAdd />} />
            <Route path="year-wise-published-article-edit" element={<YearwisePublishedArticleEdit />} />
            <Route path="journal-highlight" element={<JournalHighlight />} />
            <Route path="journal-highlight-add" element={<JournalHighlightAdd />} />
            <Route path="journal-highlight-edit" element={<JournalHighlightEdit />} />
            <Route path="special-issue-and-advertisement-banners" element={<SpecialIssueAndAdvertisementBanner />} />
            <Route path="special-issue-and-advertisement-banner-add" element={<SpecialIssueAndAdevertisementBannerAdd />} />
            <Route path="special-issue-and-advertisement-banner-edit" element={<SpecialIssueAndAdevertisementBannerEdit />} />
            <Route path="full-text" element={<FullText />} />
            <Route path="full-text-add" element={<FullTextAdd />} />
            <Route path="full-text-edit" element={<FullTextEdit />} />
            <Route path="full-text-heading" element={<FullTextHeading />} />
            <Route path="full-text-heading-add" element={<FullTextHeadingAdd />} />
            <Route path="full-text-heading-edit" element={<FullTextHeadingEdit />} />
            <Route path="upload-pdf" element={<UploadPdf />} />
            <Route path="author-list" element={<Author />} />
            <Route path="author-add" element={<AuthorAdd />} />
            <Route path="author-edit" element={<AuthorEdit />} />
            <Route path="set-anchor-id" element={<SetAnchorId />} />
            <Route path="html-preview" element={<Html />} />
            <Route path="new-format" element={<NewFormatConvert />} />
            <Route path="qc-approval" element={<QCApproval />} />
            <Route path="remarks" element={<Remarks />} />
            <Route path="user-list" element={<User />} />
            <Route path="online-submit-article" element={<OnlineSubmitArtcle />} />
            <Route path="page-menu" element={<Pagemenu />} />
            <Route path="page-menu-add" element={<PagemenuAdd />} />
            <Route path="page-menu-update" element={<PagemenuUpdate />} />
            <Route path="news-content" element={<NewsContent />} />
            <Route path="news-content-add" element={<NewsContentAdd />} />
            <Route path="news-content-edit" element={<NewsContentEdit />} />
            <Route path="profile" element={<Profile />} />
            <Route path="change-password" element={<ChangePassword />} />

            <Route path="transaction-list" element={<Transactions />} />
            <Route path="transaction-view" element={<TransactionView />} />
          </>
        )}
        {isReporter && (
          <>
            <Route index element={<Dashboard />} />
            <Route path="news-content" element={<NewsContentReporter />} />
            <Route path="news-content-add" element={<NewsContentReporterAdd />} />
            <Route path="news-content-edit" element={<NewsContentReporterEdit />} />
            <Route path="profile" element={<Profile />} />
            <Route path="change-password" element={<ChangePassword />} />
          </>
        )}
      </Route>
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}

export default Router;
