import { Routes, Route, Navigate } from "react-router-dom";
import DashboardOverview1 from "../pages/DashboardOverview1";
import Reporter from "../pages/Reporters";
import ReporterAdd from "../pages/ReporterAdd";
import ReporterEdit from '../pages/ReporterEdit';
import JournalClassification from "../pages/JournalClassification";
import JournalClassificationAdd from "../pages/JournalClassificationAdd";
import JournalClassificationEdit from "../pages/JournalClassificationEdit";
import EditorialBoard from "../pages/EditorialBoard";
import EditorialBoardAdd from "../pages/EditorialBoardAdd";
import EditorialBoardEdit from "../pages/EditorialBoardEdit";
import SubCategory from "../pages/SubCategory";
import SubCategoryAdd from "../pages/SubCategoryAdd";
import SubCategoryEdit from "../pages/SubCategoryEdit";
import NewsContent from "../pages/NewsContent";
import NewsContentAdd from "../pages/NewsContentAdd";
import NewsContentEdit from "../pages/NewsContentEdit";

import Dashboard from "../pages/ReporterPage/Dashboard";
import NewsContentReporter from "../pages/ReporterPage/NewsContent";
import NewsContentReporterAdd from "../pages/ReporterPage/NewsContentAdd";
import NewsContentReporterEdit from "../pages/ReporterPage/NewsContentEdit";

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
            <Route path="reporters" element={<Reporter />} />
            <Route path="reporter-add" element={<ReporterAdd />} />
            <Route path="reporter-edit" element={<ReporterEdit />} />
            <Route path="journalclassification" element={<JournalClassification />} />
            <Route path="journal-classification-add" element={<JournalClassificationAdd />} />
            <Route path="journal-classification-edit" element={<JournalClassificationEdit />} />
            <Route path="editorialBoard" element={<EditorialBoard />} />
            <Route path="editorialBoard-add" element={<EditorialBoardAdd />} />
            <Route path="editorialBoard-edit" element={<EditorialBoardEdit />} />
            <Route path="sub-categories" element={<SubCategory />} />
            <Route path="sub-category-add" element={<SubCategoryAdd />} />
            <Route path="sub-category-edit" element={<SubCategoryEdit />} />
            <Route path="news-content" element={<NewsContent />} />
            <Route path="news-content-add" element={<NewsContentAdd />} />
            <Route path="news-content-edit" element={<NewsContentEdit />} />
            <Route path="profile" element={<Profile />} />
            <Route path="change-password" element={<ChangePassword />} />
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
