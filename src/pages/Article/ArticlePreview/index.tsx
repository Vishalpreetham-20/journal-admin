import { map } from "lodash";
import clsx from "clsx";
import { useState, useRef, useEffect, ChangeEvent, useCallback, useMemo, memo } from "react";
import Button from "@/components/Base/Button";
import Pagination from "@/components/Base/Pagination";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import Tippy from "@/components/Base/Tippy";
import { Dialog, Menu } from "@/components/Base/Headless";
import Table from "@/components/Base/Table";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ThunkDispatch } from "@reduxjs/toolkit";
import { articlePreviewList } from "@/stores/articlePreview/action";
import { RootState } from "@/stores/store";
import API_BASE_URL from "@/stores/constant";
import { toastFailed, toastSuccess } from "@/stores/services/toats";
import { FiChevronDown, FiChevronUp, FiEdit, FiUpload } from "react-icons/fi";
import React from "react";
import moment from "moment";
import { Base64 } from "@/utils/base64";
import { log } from "console";

interface JournalDataInterface {
  _id: string,
  journal_name: string,
  uuid: string
}

interface volumeIssueInterface {
  _id: string,
  issue_type: string,
  volume: string,
  issue: string,
  uuid: string
}
interface articleInterface {
  _id: string,
  name: string,
  uuid: string
}
interface journalHighlightsInterface {
  _id: string,
  highlight_name: string,
  highlight_content: string,
  uuid: string
}

interface headingDetails {
  __id: string,
  heading: string,
  uuid: string
}

interface fulltexts {
  _id: string,
  heading_uuid: string,
  content: string,
  uuid: string,
  heading_details: [headingDetails]
}

interface Authors {
  _id: string,
  author_name: string,
  author_affiliation_equal_to: string,
  qualification: string,
  department: string,
  university_name_1: string,
  university_name_2: string,
  other_information_regular_author: string,
  other_information_corresponding_author: string,
  country: string,
  author_type: string,
  telephone: string,
  fax: string,
  email_1: string,
  email_2: string,
  is_equal_cotributor: string,
  uuid: string,
  designation: string,
  institue_college: string
}

interface ArticlePreviewInterface {
  _id: string,
  journal_uuid: string,
  article_access_types: string,
  month: string,
  year: string,
  journal_short_name: string,
  article_title: string,
  keyword: string,
  related_journal_highlights: any,
  author_name: string,
  abstract: string,
  start_page_number: string,
  end_page_number: string,
  received_date: string,
  manuscript_number: string,
  editor_assigned: string,
  pre_qc_number: string,
  reviewed_date: string,
  qc_number: string,
  revised_date: string,
  revised_manuscript_number: string,
  accepted_date: string,
  published_date: string,
  article_citation: string,
  article_copyright: string,
  sources_of_funding: string,
  competing_interests: string,
  supplimentory_file: string,
  article_old_id: string,
  old_pdf_name: string,
  image: string,
  pdf: string,
  pdf_url: string,
  image_url: string,
  volume_issue: [volumeIssueInterface],
  article_types: [articleInterface],
  journal_highlights: [journalHighlightsInterface],
  is_qc_approval: Boolean,
  is_converted_into_new_format: Boolean,
  fulltexts: [fulltexts],
  authors: [Authors],
  doi: string,
  is_move_to_articleinpress: Boolean,
  is_move_to_months: Boolean,
  is_current_issue_highlight: Boolean,
  is_active: Boolean,
  createdAt: string,
  updatedAt: string,
  uuid: string,

}

interface ArticleInpress {
  uuid: string,
  is_move_to_articleinpress: boolean
}

interface ArticleMovetoMonths {
  uuid: string,
  is_move_to_months: boolean
}

// Define interface for grouped articles
interface GroupedArticles {
  volume: string;
  issue: string;
  articles: ArticlePreviewInterface[];
}

function Main() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const encodedData = queryParams.get('journalUUID');
  const [journalId, setJournalId] = useState<string | null>(null);
  const [articleInpress, setArticleInpress] = useState<ArticleInpress[]>([]);
  const [articleMovetoMonths, setArticleMovetoMonths] = useState<ArticleMovetoMonths[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const [search, setSearch] = useState<string>("");

  // console.log(articleMovetoMonths, 'dhveghfvs');



  useEffect(() => {
    if (encodedData) {
      const decodedData = Base64.decode(encodedData);
      setJournalId(decodedData);
      
      // Immediately check for cached data when opening in new tab
      const prefix = `article-preview-${decodedData}-`;
      const exactKey = `${prefix}${search || ""}`;
      const now = Date.now();
      const cacheExpiry = 2 * 60 * 1000; // 2 minutes cache

      // 1) Try exact key (matches current search)
      const exactData = localStorage.getItem(exactKey);
      const exactTsRaw = localStorage.getItem(`${exactKey}-timestamp`);
      const exactTs = exactTsRaw ? parseInt(exactTsRaw) : 0;
      if (exactData && exactTs && (now - exactTs) < cacheExpiry) {
        try {
          dispatch({ type: 'articlePreview/articlePreviewListSuccess', payload: JSON.parse(exactData) });
          return;
        } catch (_) {}
      }

      // 2) Fallback: find most recent cached for this journal (any search)
      let bestData: string | null = null;
      let bestTs = 0;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith(prefix) && !key.endsWith('-timestamp')) {
            const tsRaw = localStorage.getItem(`${key}-timestamp`);
            const ts = tsRaw ? parseInt(tsRaw) : 0;
            if (ts && (now - ts) < cacheExpiry && ts > bestTs) {
              bestTs = ts;
              bestData = localStorage.getItem(key);
            }
          }
        }
      } catch (_) {}
      if (bestData) {
        try {
          dispatch({ type: 'articlePreview/articlePreviewListSuccess', payload: JSON.parse(bestData) });
        } catch (_) {}
      }
    }
  }, [encodedData, dispatch, search]);



  const [currentPage, setCurrentPage] = useState<number>(1);

  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const [deleteItemUUID, setDeleteItemUUID] = useState("");
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const deleteButtonRef = useRef(null);
  const articlePreviewState: any = useSelector((state: RootState) => state.articlePreview?.articlePreviewData);
  const { articlePreviewListData, backendTotalItems }: { articlePreviewListData: ArticlePreviewInterface[]; backendTotalItems: number } = useMemo(() => {
    let list: ArticlePreviewInterface[] = [];
    let count = 0;
    const raw = articlePreviewState;
    if (Array.isArray(raw)) {
      list = raw as ArticlePreviewInterface[];
      count = list.length;
    } else if (raw && raw.data) {
      const inner = raw.data;
      if (Array.isArray(inner)) {
        list = inner as ArticlePreviewInterface[];
        count = list.length;
      } else if (inner && Array.isArray(inner.data)) {
        list = inner.data as ArticlePreviewInterface[];
        count = Number(inner.count) || 0;
      }
    }
    return { articlePreviewListData: list, backendTotalItems: count };
  }, [articlePreviewState]);
  const articlePreviewLoading = useSelector((state: RootState) => state.articlePreview?.loading || false);
  const articlePreviewError = useSelector((state: RootState) => state.articlePreview?.error || null);


  // console.log(articlePreviewListData, "articlePreview")

  const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
  const [classificationUUID, setClassificationUUID] = useState("");

  const month = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];


  // console.log(articlePreviewListData, "dddd");




  // Group articles by volume and issue - optimized with better memoization
  const groupedArticlesArray: GroupedArticles[] = useMemo(() => {
    if (!articlePreviewListData || articlePreviewListData.length === 0) {
      return [];
    }

    const grouped = articlePreviewListData.reduce(
      (acc: Record<string, GroupedArticles>, item: ArticlePreviewInterface) => {
        const volume = item.volume_issue?.length > 0 ? item.volume_issue[0].volume : "";
        const issue = item.volume_issue?.length > 0 ? item.volume_issue[0].issue : "";
        const key = `${volume}-${issue}`;
        if (!acc[key]) {
          acc[key] = { volume, issue, articles: [] };
        }
        acc[key].articles.push(item);
        return acc;
      },
      {} as Record<string, GroupedArticles>
    );
    
    // Respect backend ordering within a page; overall newest-first is handled by flipping backend page index
    return Object.values(grouped);
  }, [articlePreviewListData]);

  // console.log(groupedArticlesArray, 'groupedArticlesArray');

  // Backend-driven pagination: API returns only the current page of articles
  const totalPages = Math.max(1, Math.ceil(backendTotalItems / itemsPerPage));
  const startIndex = backendTotalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, backendTotalItems);

  const scrollToTop = useCallback(() => {
    if (topRef.current && typeof topRef.current.scrollIntoView === 'function') {
      topRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const goToPage = useCallback((page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    scrollToTop();
  }, [totalPages, scrollToTop]);

  // Windowed pagination numbers with ellipses (responsive)
  const getPageNumbers = useCallback(() => {
    const maxPageLinks = 7; // window size
    if (totalPages <= maxPageLinks) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | '…')[] = [];
    const half = Math.floor(maxPageLinks / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + maxPageLinks - 1);
    if (end - start + 1 < maxPageLinks) {
      start = Math.max(1, end - maxPageLinks + 1);
    }
    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('…');
    }
    for (let p = start; p <= end; p++) pages.push(p);
    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('…');
      pages.push(totalPages);
    }
    return pages;
  }, [currentPage, totalPages]);

  // Simple zero-based backend page index (backend controls order)
  const computeEffectiveBackendPage = useCallback(() => {
    return Math.max(0, currentPage - 1);
  }, [currentPage]);

  // Reset to first page when dataset changes
  useEffect(() => {
    setCurrentPage(1);
  }, [journalId, search, itemsPerPage]);

  // Clamp current page when total changes
  useEffect(() => {
    if (!backendTotalItems || backendTotalItems <= 0) return; // avoid resetting while loading/unknown
    const pages = Math.max(1, Math.ceil(backendTotalItems / itemsPerPage));
    if (currentPage > pages) setCurrentPage(pages);
  }, [backendTotalItems, itemsPerPage, currentPage]);

  // Memoized journal name lookup
  const journalName = useMemo(() => {
    return journalData.find(journal => journal.uuid === journalId)?.journal_name || '';
  }, [journalData, journalId]);

  // Memoized journal data fetching with caching
  const fetchJournalData = useCallback(async () => {
    try {
      // Check cache first
      const cachedData = localStorage.getItem('journal-dropdown-cache');
      const cacheTimestamp = localStorage.getItem('journal-dropdown-cache-timestamp');
      const now = Date.now();
      const cacheExpiry = 10 * 60 * 1000; // 10 minutes for journal data

      if (cachedData && cacheTimestamp && (now - parseInt(cacheTimestamp)) < cacheExpiry) {
        setJournalData(JSON.parse(cachedData));
        return;
      }

        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/journal/dropdownList`, {
          method: 'GET',
          headers: {
            'authorization': `Bearer ${accessToken}`
          }
        });

        if (!response.ok) {
          const errorMessage = await response.text();
          throw new Error(JSON.parse(errorMessage).message);
        }
        const data = await response.json();
        setJournalData(data?.data);
      
      // Cache the data
      localStorage.setItem('journal-dropdown-cache', JSON.stringify(data?.data));
      localStorage.setItem('journal-dropdown-cache-timestamp', now.toString());
      } catch (error: any) {
      console.error('Error fetching journal data:', error);
        toastFailed(error.message);
      }
  }, []);

  useEffect(() => {
    fetchJournalData();
  }, [fetchJournalData])
  // Handle page change


  // Ultra-fast article preview fetching with immediate cache
  const debouncedFetchArticles = useCallback(
    (() => {
      let timeoutId: NodeJS.Timeout;
      return (searchTerm: string, journalId: string | null) => {
        if (journalId) {
          // Immediate cache check - no debounce for cache hits
          const cacheKey = `article-preview-${journalId}-${searchTerm}`;
          const cachedData = localStorage.getItem(cacheKey);
          const cacheTimestamp = localStorage.getItem(`${cacheKey}-timestamp`);
          const now = Date.now();
          const cacheExpiry = 2 * 60 * 1000; // 2 minutes cache

          if (cachedData && cacheTimestamp && (now - parseInt(cacheTimestamp)) < cacheExpiry) {
            // Use cached data immediately - no delay
            const parsedData = JSON.parse(cachedData);
            dispatch({ type: 'articlePreview/articlePreviewListSuccess', payload: parsedData });
            return;
          }
        }

        // Only debounce for network requests
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          if (journalId) {
            // Cancel previous request
            if (abortControllerRef.current) {
              abortControllerRef.current.abort();
            }
            
            // Create new abort controller
            abortControllerRef.current = new AbortController();
            
            setIsLoading(true);
            setError(null);
            dispatch(articlePreviewList(searchTerm, journalId, abortControllerRef.current.signal, computeEffectiveBackendPage(), itemsPerPage));
          }
        }, 50); // Ultra-fast 50ms debounce for network requests only
      };
    })(),
    [dispatch, currentPage, itemsPerPage, computeEffectiveBackendPage]
  );

  // Fetch on search changes (debounced)
  useEffect(() => {
    debouncedFetchArticles(search, journalId);
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [search, journalId, debouncedFetchArticles]);

  // Immediate fetch on page/limit changes (no debounce to keep pager snappy)
  useEffect(() => {
    if (!journalId) return;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();
    setIsLoading(true);
    setError(null);
    dispatch(articlePreviewList(search, journalId, abortControllerRef.current.signal, computeEffectiveBackendPage(), itemsPerPage));
  }, [currentPage, itemsPerPage, journalId]);

  // Update loading state based on Redux state
  useEffect(() => {
    setIsLoading(articlePreviewLoading);
    if (articlePreviewError) {
      setError(articlePreviewError);
    }
  }, [articlePreviewLoading, articlePreviewError]);

  // Removed background refresh for faster loading

  // Avoid bulk localStorage writes on load to keep UI responsive
  // Data for new tabs will be stored lazily on user interaction (hover/click)

  interface payload {
    is_move_to_months?: Boolean,
    is_move_to_articleinpress?: Boolean
  }

  const updateOrInsertArticle = (newArticle: ArticleInpress) => {
    setArticleInpress(prevArticles => {
      const { uuid } = newArticle;
      const index = prevArticles.findIndex(article => article.uuid === uuid);
      if (index !== -1) {
        // Update the existing article
        return prevArticles.map(article =>
          article.uuid === uuid ? { ...article, ...newArticle } : article
        );
      } else {
        // Insert the new article
        return [...prevArticles, newArticle];
      }
    });
  };
  // console.log(articleInpress, 'ssss')


  // Update or insert article in the months array
  const updateOrInsertArticleMonth = (newArticle: ArticleMovetoMonths) => {
    setArticleMovetoMonths(prevArticles => {
      const { uuid } = newArticle;
      const index = prevArticles.findIndex(article => article.uuid === uuid);
      if (index !== -1) {
        // Update the existing article
        return prevArticles.map(article =>
          article.uuid === uuid ? { ...article, ...newArticle } : article
        );
      } else {
        // Insert the new article
        return [...prevArticles, newArticle];
      }
    });
  };

  // Handle checkbox change
  // const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, uuid: string, fieldname: string) => {
  //   const isChecked = e.target.checked;

  //   if (fieldname === "updateArticleMovetoMonths") {
  //     updateOrInsertArticleMonth({ uuid, is_move_to_months: isChecked });
  //     console.log("Count of true in articleMovetoMonths:", articleMovetoMonths.filter(article => article.is_move_to_months).length);
  //   }
  //   if (fieldname === "updateArticleinpress") {
  //     updateOrInsertArticle({ uuid, is_move_to_articleinpress: isChecked });
  //   }

  //    if (fieldname === "removeArticleMovetoMonths") {
  //     updateOrInsertArticleMonth({ uuid, is_move_to_months: !isChecked });
  //     console.log("Count of true in articleMovetoMonths:", articleMovetoMonths.filter(article => article.is_move_to_months).length);
  //   }
  //   if (fieldname === "removeArticleinpress") {
  //     updateOrInsertArticle({ uuid, is_move_to_articleinpress: !isChecked });
  //   }

  // };

  const handleCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    uuid: string,
    fieldname: string
  ) => {
    const isChecked = e.target.checked;

    switch (fieldname) {
      case "updateArticleMovetoMonths":
        updateOrInsertArticleMonth({ uuid, is_move_to_months: isChecked });
        break;

      case "removeArticleMovetoMonths":
        updateOrInsertArticleMonth({ uuid, is_move_to_months: !isChecked });
        break;

      case "updateArticleinpress":
        updateOrInsertArticle({ uuid, is_move_to_articleinpress: isChecked });
        break;

      case "removeArticleinpress":
        updateOrInsertArticle({ uuid, is_move_to_articleinpress: !isChecked });
        break;

      default:
        console.warn("Unhandled checkbox fieldname:", fieldname);
    }
  };




  const handleCheckboxCurrentIssue = async (e: React.ChangeEvent<HTMLInputElement>, uuid: string) => {
    const isChecked = e.target.checked;
    try {
      let payload = {
        is_current_issue_highlight: isChecked,
        uuid: uuid
      }
      const accessToken = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE_URL}/admin/Article/updateArticleToCurrentIssueHighlight`, {
        method: 'put',
        body: JSON.stringify(payload),
        headers: {
          'Content-Type': 'application/json',
          'authorization': `Bearer ${accessToken}`
        }
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(JSON.parse(errorMessage).message);
      }
      const data = await response.json();
      toastSuccess(data?.message)
      dispatch(articlePreviewList(search, journalId, undefined, computeEffectiveBackendPage(), itemsPerPage))
    } catch (error: any) {
      toastFailed(error.message);
    }
  };

  // const submitData = async (fieldname: string) => {
  //   try {
  //     let payload: any = [];
  //     if (fieldname == "updateArticleMovetoMonths") {
  //       payload = articleMovetoMonths
  //     }
  //     if (fieldname == "updateArticleinpress") {
  //       payload = articleInpress
  //     }

  //     if (fieldname === 'removeArticleMovetoMonths') {
  //       payload = articleMovetoMonths
  //     }

  //     if (fieldname === 'removeArticleinpress') {
  //       payload = articleInpress
  //     }

  //     const accessToken = localStorage.getItem('accessToken');
  //     const response = await fetch(`${API_BASE_URL}/admin/Article/${fieldname}`, {
  //       method: 'put',
  //       body: JSON.stringify(payload),
  //       headers: {
  //         'Content-Type': 'application/json',
  //         'authorization': `Bearer ${accessToken}`
  //       }
  //     });

  //     if (!response.ok) {
  //       const errorMessage = await response.text();
  //       throw new Error(JSON.parse(errorMessage).message);
  //     }
  //     const data = await response.json();
  //     toastSuccess(data?.message)
  //     // dispatch(articlePreviewList(search,journalId))
  //   } catch (error: any) {
  //     toastFailed(error.message);
  //   }
  // }

  const submitData = async (fieldname: string) => {
    try {
      let payload: any = [];

      // Decide payload based on the fieldname and filter condition
      switch (fieldname) {
        case "updateArticleMovetoMonths":
          payload = articleMovetoMonths.filter(item => item.is_move_to_months === true);
          break;

        case "removeArticleMovetoMonths":
          fieldname = "updateArticleMovetoMonths";
          payload = articleMovetoMonths.filter(item => item.is_move_to_months === false);
          break;

        case "updateArticleinpress":
          payload = articleInpress.filter(item => item.is_move_to_articleinpress === true);
          break;

        case "removeArticleinpress":
          fieldname = "updateArticleinpress";
          payload = articleInpress.filter(item => item.is_move_to_articleinpress === false);
          break;

        default:
          throw new Error("Invalid action type");
      }

      const accessToken = localStorage.getItem('accessToken');
      const response = await fetch(`${API_BASE_URL}/admin/Article/${fieldname}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
        headers: {
          'Content-Type': 'application/json',
          'authorization': `Bearer ${accessToken}`
        }
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(JSON.parse(errorMessage).message);
      }

      const data = await response.json();
      toastSuccess(data?.message);

      // Optionally refresh the list if needed
      // dispatch(articlePreviewList(search, journalId));
    } catch (error: any) {
      toastFailed(error.message);
    }
  };


  const fixUrlProtocol = (url: string | undefined): string | undefined => {
    if (url && url.startsWith("https//")) {
      return url.replace("https//", "https://");
    }
    return url;
  };

  // Function to store data for new tab scenarios - optimized
  const storeDataForNewTab = useCallback((item: ArticlePreviewInterface, type: 'html' | 'pdf') => {
    const key = type === 'html' ? 'html-preview-state' : 'upload-pdf-state';
    try {
      // Always store minimal data to prevent localStorage issues
        const minimalData = {
          _id: item._id,
          uuid: item.uuid,
          journal_uuid: item.journal_uuid,
        article_title: item.article_title?.substring(0, 200), // Limit title length
        author_name: item.author_name?.substring(0, 100), // Limit author name
        abstract: item.abstract?.substring(0, 500), // Limit abstract size
          doi: item.doi,
          published_date: item.published_date,
          start_page_number: item.start_page_number,
          end_page_number: item.end_page_number,
        // Store only essential author info
        authors: item.authors?.slice(0, 2).map(author => ({
          _id: author._id,
          author_name: author.author_name?.substring(0, 50),
          email_1: author.email_1,
          uuid: author.uuid
        })) || [],
        // Store only essential fulltext info
        fulltexts: item.fulltexts?.slice(0, 1).map(fulltext => ({
          _id: fulltext._id,
          heading_uuid: fulltext.heading_uuid,
          uuid: fulltext.uuid
        })) || []
      };
      
      localStorage.setItem(key, JSON.stringify(minimalData));
      localStorage.setItem(`${key}-timestamp`, Date.now().toString());
      
      console.log(`Stored ${type} data for new tab:`, item.article_title);
    } catch (error) {
      console.error(`Error storing ${type} data:`, error);
      // Fallback: store only essential data
      try {
        const fallbackData = {
          _id: item._id,
          uuid: item.uuid,
          journal_uuid: item.journal_uuid,
          article_title: item.article_title?.substring(0, 100)
        };
        localStorage.setItem(key, JSON.stringify(fallbackData));
      } catch (fallbackError) {
        console.error('Fallback storage also failed:', fallbackError);
      }
    }
  }, []);

  // Function to create safe URL for large data
  const createSafeUrl = (item: ArticlePreviewInterface, type: 'html' | 'pdf') => {
    try {
      const dataString = JSON.stringify(item);
      const dataSize = new Blob([dataString]).size;
      const maxUrlSize = 2048; // 2KB limit for URL
      
      if (dataSize > maxUrlSize) {
        // Use a minimal data approach for large articles
        const minimalData = {
          _id: item._id,
          uuid: item.uuid,
          journal_uuid: item.journal_uuid,
          article_title: item.article_title?.substring(0, 200), // Limit title length
          author_name: item.author_name?.substring(0, 100), // Limit author name
          doi: item.doi
        };
        return `/${type === 'html' ? 'html-preview' : 'upload-pdf'}?data=${encodeURIComponent(JSON.stringify(minimalData))}`;
      } else {
        return `/${type === 'html' ? 'html-preview' : 'upload-pdf'}?data=${encodeURIComponent(dataString)}`;
      }
    } catch (error) {
      console.error('Error creating safe URL:', error);
      // Return a basic URL without data
      return `/${type === 'html' ? 'html-preview' : 'upload-pdf'}`;
    }
  };

  // Function to create safe abstract URL
  const createSafeAbstractUrl = (item: ArticlePreviewInterface) => {
    try {
      const abstractData = {
        _id: item._id,
        journal_uuid: item.journal_uuid,
        article_title: item.article_title?.substring(0, 200), // Limit title length
        author_name: item.author_name?.substring(0, 100), // Limit author name
        abstract: item.abstract?.substring(0, 2000), // Limit abstract size
        start_page_number: item.start_page_number,
        end_page_number: item.end_page_number,
        published_date: item.published_date,
        volume_issue: item.volume_issue?.slice(0, 1), // Limit to first volume/issue
        article_types: item.article_types?.slice(0, 1), // Limit to first article type
        uuid: item.uuid
      };
      
      const dataString = JSON.stringify(abstractData);
      const dataSize = new Blob([dataString]).size;
      const maxUrlSize = 2048; // 2KB limit for URL
      
      if (dataSize > maxUrlSize) {
        // Use minimal data for very large abstracts
        const minimalAbstractData = {
          _id: item._id,
          journal_uuid: item.journal_uuid,
          article_title: item.article_title?.substring(0, 100),
          author_name: item.author_name?.substring(0, 50),
          abstract: item.abstract?.substring(0, 500),
          uuid: item.uuid
        };
        return `/abstract?article=${encodeURIComponent(Base64.encode(JSON.stringify(minimalAbstractData)))}`;
      } else {
        return `/abstract?article=${encodeURIComponent(Base64.encode(JSON.stringify(abstractData)))}`;
      }
    } catch (error) {
      console.error('Error creating safe abstract URL:', error);
      // Return a basic URL without data
      return `/abstract`;
    }
  };

  // Function to create safe URLs for author-list and full-text
  const createSafeDataUrl = (item: ArticlePreviewInterface, type: 'author-list' | 'full-text') => {
    try {
      const data = {
        article_uuid: item.uuid,
        journal_uuid: item.journal_uuid,
      };
      
      const dataString = JSON.stringify(data);
      const encodedData = btoa(dataString);
      const url = `/${type}?data=${encodeURIComponent(encodedData)}`;
      
      // Check if URL is too long
      if (url.length > 2048) {
        console.warn(`URL too long for ${type}, using minimal data`);
        return `/${type}`;
      }
      
      return url;
    } catch (error) {
      console.error(`Error creating safe ${type} URL:`, error);
      return `/${type}`;
    }
  };


  return (
    <>
      <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
        <h2 className="mr-auto text-base font-medium" style={{ color: "green" }}>
          {journalName}
        </h2>
        <Link to="/article-list">
          <Button variant="primary">
            <Lucide icon="CornerUpLeft" />
          </Button>
        </Link>
        <div className="ml-3 flex items-center">
          <span className="mr-2 text-sm text-slate-600">Items per page</span>
          <FormSelect
            className="w-24"
            value={itemsPerPage}
            onChange={(e: any) => {
              const next = parseInt(e.target.value || '10', 10);
              setItemsPerPage(next);
              setCurrentPage(1);
              scrollToTop();
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </FormSelect>
        </div>
      </div>



      {/* BEGIN: Data List */}
      <div ref={topRef} className="col-span-12 overflow-auto intro-y lg:overflow-visible" style={{ width: '100%', overflowX: 'auto' }}>
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">Loading articles...</span>
          </div>
        )}


        {/* Error State */}
        {error && !isLoading && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
            <button 
              onClick={() => {
                setError(null);
                debouncedFetchArticles(search, journalId);
              }}
              className="ml-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm"
            >
              Retry
            </button>
          </div>
        )}

        <Table
          className="border-separate overflow-auto border-spacing-y-[10px] -mt-2"
          style={{ backgroundColor: "white", padding: 10 }}
        >
          {!isLoading && !error && groupedArticlesArray.length > 0 ? (
            map(groupedArticlesArray, (group: GroupedArticles, groupIndex: number) => (
              <React.Fragment key={groupIndex}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #ddd" }}>
                    <td colSpan={3}>Volume {group.volume} , Issue {group.issue}</td>
                  </tr>
                </thead>
                <tbody>
                  {map(group.articles, (item: ArticlePreviewInterface, index: number) => (
                    <tr
                      key={index}
                      style={{ borderBottom: "1px solid #ddd", backgroundColor: "#DCDCDC" }}
                    >
                      <td style={{ borderRight: "1px solid #ddd", padding: "8px" }}>{index + 1}</td>
                      <td style={{ borderRight: "1px solid #ddd", padding: "8px" }}>
                        <small style={{ color: "#0000FF" }}>{item.article_title}</small>
                        <br />
                        Article Type: {item.article_types?.length > 0 ? item.article_types[0].name : "Unknown"} <br />
                        Author(s): {item.author_name || "Unknown"} <br />
                        <a
                          href={`/articles-add-doi?article=${Base64.encode(
                            JSON.stringify({
                              _id: item._id,
                              journal_uuid: item.journal_uuid,
                              article_title: item.article_title,
                              doi: item.doi,
                              uuid: item.uuid,
                            })
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="danger">ADD DOI &gt;&gt;</Button>
                        </a>
                        DOI : {item.doi || "N/A"}
                        <br />
                        <small>
                          Article Published date: {moment(item.published_date).format("DD/MM/YYYY") || "N/A"}
                        </small>{" "}
                        ∣
                        <small>
                          Page Num {item.start_page_number || "N/A"} - {item.end_page_number || "N/A"}
                        </small>{" "}
                        ∣
                        <small>Old Article id: {item.article_old_id || "0"}</small>
                        <table style={{ borderCollapse: "collapse", border: "1px solid black" }}>
                          <tbody>
                            <tr>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                {item.abstract ? (
                                  <a
                                    href={createSafeAbstractUrl(item)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ textDecoration: "none", color: "inherit" }}
                                  >
                                    Abstract <span style={{ color: "green" }}>✔</span>
                                  </a>
                                ) : (
                                  <span>Abstract <span style={{ color: "red" }}>✖</span></span>
                                )}
                              </th>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                <a
                                  href={createSafeUrl(item, 'html')}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigate("/html-preview", { state: item });
                                  }}
                                  onMouseEnter={() => {
                                    storeDataForNewTab(item, 'html');
                                  }}
                                  onContextMenu={() => {
                                    storeDataForNewTab(item, 'html');
                                  }}
                                  onAuxClick={(e) => {
                                    // Middle click or right-click
                                    if (e.button === 1 || e.button === 2) {
                                      storeDataForNewTab(item, 'html');
                                    }
                                  }}
                                  style={{ cursor: "pointer", textDecoration: "none", color: "inherit" }}
                                >
                                  HTML <span style={{ color: "green" }}>✔</span>
                                </a>
                              </th>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                {item?.pdf_url ? (
                                  <a
                                    // href={item?.pdf_url}
                                    href={fixUrlProtocol(item?.pdf_url)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ textDecoration: "none", color: "inherit" }}
                                  >
                                    PDF <span style={{ color: "green" }}>✔</span>
                                  </a>
                                ) : (
                                  <Link to="">
                                    PDF <span style={{ color: "red" }}>✖</span>
                                  </Link>
                                )}
                              </th>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                <a
                                  href={createSafeUrl(item, 'pdf')}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigate("/upload-pdf", { state: item });
                                  }}
                                  onMouseEnter={() => {
                                    storeDataForNewTab(item, 'pdf');
                                  }}
                                  style={{ cursor: "pointer", textDecoration: "none", color: "inherit" }}
                                >
                                  <span style={{ display: "flex" }}>
                                    Upload PDF <FiUpload color="" />
                                  </span>
                                </a>
                              </th>
                              {item.authors.length > 0 ? (
                                <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                  <a
                                    href={createSafeDataUrl(item, 'author-list')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Authors <span style={{ color: "green" }}>✔</span>
                                  </a>
                                </th>
                              ) : (
                                <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                  <a
                                    href={createSafeDataUrl(item, 'author-list')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Authors <span style={{ color: "red" }}>✖</span>
                                  </a>
                                </th>
                              )}
                              {item.fulltexts.length > 0 ? (
                                <th style={{ padding: "5px" }}>
                                  <a
                                    href={createSafeDataUrl(item, 'full-text')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Fulltext Content <span style={{ color: "green" }}>✔</span>
                                  </a>
                                </th>
                              ) : (
                                <th style={{ padding: "5px" }}>
                                  <a
                                    href={createSafeDataUrl(item, 'full-text')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Fulltext Content <span style={{ color: "red" }}>✖</span>
                                  </a>
                                </th>
                              )}
                            </tr>
                          </tbody>
                        </table>
                        <table style={{ borderCollapse: "collapse", border: "1px solid black" }}>
                          <tbody>
                            <tr>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                <Link
                                  to="/new-format"
                                  state={{ article_uuid: item.uuid, journal_uuid: item.journal_uuid }}
                                >
                                  Is Converted into new format
                                </Link>
                              </th>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                {item.is_converted_into_new_format ? (
                                  <>
                                    Yes <span style={{ color: "green" }}>✔</span>
                                  </>
                                ) : (
                                  <>
                                    No <span style={{ color: "red" }}>✖</span>
                                  </>
                                )}
                              </th>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                <Link
                                  to="/qc-approval"
                                  state={{ article_uuid: item.uuid, journal_uuid: item.journal_uuid }}
                                >
                                  QC Approval
                                </Link>
                              </th>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                {item.is_qc_approval ? (
                                  <>
                                    Yes <span style={{ color: "green" }}>✔</span>
                                  </>
                                ) : (
                                  <>
                                    No <span style={{ color: "red" }}>✖</span>
                                  </>
                                )}
                              </th>
                              <th style={{ borderRight: "1px solid black", padding: "5px" }}>
                                <Link
                                  to="/remarks"
                                  state={{ article_uuid: item.uuid, journal_uuid: item.journal_uuid }}
                                >
                                  Remarks
                                </Link>
                              </th>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                      <td style={{ padding: "8px" }}>
                        <div className="flex items-center">
                          <input
                            key={item.uuid}
                            id={`move-to-months-${item.uuid}`}
                            type="checkbox"
                            defaultChecked={item.is_move_to_months === true}
                            onChange={(e) => handleCheckboxChange(e, item.uuid, "updateArticleMovetoMonths")}
                            value=""
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                          />
                          <label htmlFor={`move-to-months-${item.uuid}`} className="ms-2 text-sm">
                            <small style={{ color: "#d68910" }}>
                              ({month[Number(item.month)]}-{item.year}) Move to Months
                            </small>
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            key={item._id}
                            id={`move-to-articleinpress-${item.uuid}`}
                            defaultChecked={item.is_move_to_articleinpress === true}
                            onChange={(e) => handleCheckboxChange(e, item.uuid, "updateArticleinpress")}
                            type="checkbox"
                            value=""
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                          />
                          <label htmlFor={`move-to-articleinpress-${item.uuid}`} className="ms-2 text-sm">
                            <small style={{ color: "#196f3d" }}>Move to Articleinpress</small>
                          </label>
                        </div>
                        <Link className="flex items-center mr-3" to="/article-edit" state={item}>
                          <FiEdit color="#0000FF" className="mr-2" />
                          <small style={{ color: "#0000FF" }}>Edit article</small>
                        </Link>
                        <br />
                        <div className="flex items-center">
                          <input
                            key={item.uuid}
                            id={`current-issue-highlight-${item.uuid}`}
                            type="checkbox"
                            checked={item.is_current_issue_highlight === true}
                            onChange={(e) => handleCheckboxCurrentIssue(e, item.uuid)}
                            value=""
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-2 border-grey rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                          />
                          <label htmlFor={`current-issue-highlight-${item.uuid}`} className="ms-2 text-sm">
                            <small style={{ color: "#0e6655" }}>current issue highlight</small>
                          </label>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </React.Fragment>
            ))
          ) : !isLoading && !error ? (
            <tr>
              <td colSpan={3}>
                <center>No Record Found</center>
              </td>
            </tr>
          ) : null}
        </Table>
        {/* Pagination Controls (backend-driven) */}
        {!isLoading && !error && backendTotalItems > 0 && (
          <div className="flex items-center justify-between mt-3">
            <div className="text-sm text-slate-600">
              Showing {backendTotalItems === 0 ? 0 : startIndex}–{endIndex} of {backendTotalItems}
            </div>
            <Pagination>
              <li>
                <Button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                >
                  Prev
                </Button>
              </li>
              {getPageNumbers().map((p, idx) => (
                <li key={`${p}-${idx}`}>
                  {p === '…' ? (
                    <Button disabled>…</Button>
                  ) : (
                    <Button
                      className={p === currentPage ? 'bg-primary text-white dark:bg-primary' : ''}
                      onClick={() => goToPage(p as number)}
                      aria-current={p === currentPage ? 'page' : undefined}
                    >
                      {p}
                    </Button>
                  )}
                </li>
              ))}
              <li>
                <Button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                >
                  Next
                </Button>
              </li>
            </Pagination>
          </div>
        )}
        <div className="bg-gray-100 text-gray-800 rounded-md p-4 shadow-lg sticky bottom-0 left-0 right-0 flex items-center">
          {/* {articleMovetoMonths.filter(article => article.is_move_to_months).length >=2 &&<button onClick={()=>submitData("updateArticleMovetoMonths")} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded mr-2">
            MOVE ALL TO MONTHS
          </button>}
          {articleInpress.filter(article => article.is_move_to_articleinpress).length>=2&&<button onClick={()=>submitData("updateArticleinpress")} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
            MOVE TO ARTICLES IN PRESS
          </button>} */}
          {articleMovetoMonths.filter(article => article.is_move_to_months).length >= 1 && <button onClick={() => submitData("updateArticleMovetoMonths")} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded mr-2">
            MOVE ALL TO MONTHS
          </button>}
          {articleInpress.filter(article => article.is_move_to_articleinpress).length >= 1 && <button onClick={() => submitData("updateArticleinpress")} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
            MOVE TO ARTICLES IN PRESS
          </button>}

          {/* unclick */}
          {articleMovetoMonths.filter(article => article.is_move_to_months === false).length >= 1 && <button onClick={() => submitData("removeArticleMovetoMonths")} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded mr-2">
            REMOVE FROM ALL TO MONTHS
          </button>}
          {articleInpress.filter(article => article.is_move_to_articleinpress === false).length >= 1 && <button onClick={() => submitData("removeArticleinpress")} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
            REMOVE FROM ARTICLES IN PRESS
          </button>}
        </div>
      </div>

      {/* END: Data List */}
      {/* BEGIN: Pagination */}

      {/* END: Pagination */}

      {/* BEGIN: Delete Confirmation Modal */}
      <Dialog
        open={deleteConfirmationModal}
        onClose={() => {
          setDeleteConfirmationModal(false);
        }}
        initialFocus={deleteButtonRef}
      >
        <Dialog.Panel>
          <div className="p-5 text-center">
            <Lucide
              icon="XCircle"
              className="w-16 h-16 mx-auto mt-3 text-danger"
            />
            <div className="mt-5 text-3xl">Are you sure?</div>
            <div className="mt-2 text-slate-500">
              Do you really want to delete these records? <br />
              This process cannot be undone.
            </div>
          </div>
          <div className="px-5 pb-8 text-center">
            <Button
              variant="outline-secondary"
              type="button"
              onClick={() => {
                setDeleteConfirmationModal(false);
              }}
              className="w-24 mr-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              type="button"
              className="w-24"
              ref={deleteButtonRef}
              onClick={() => {
                setDeleteConfirmationModal(false);
                // deleteItem();
              }}
            >
              Delete
            </Button>
          </div>
        </Dialog.Panel>
      </Dialog>
      {/* END: Delete Confirmation Modal */}
    </>
  );
}

export default Main;
