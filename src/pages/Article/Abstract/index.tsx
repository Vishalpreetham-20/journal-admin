import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Base64 } from "@/utils/base64";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import moment from "moment";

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
  journal_highlights: any[],
  is_qc_approval: Boolean,
  is_converted_into_new_format: Boolean,
  fulltexts: any[],
  authors: any[],
  doi: string,
  is_move_to_articleinpress: Boolean,
  is_move_to_months: Boolean,
  is_current_issue_highlight: Boolean,
  is_active: Boolean,
  createdAt: string,
  updatedAt: string,
  uuid: string,
}

function Main() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const encodedArticleData = queryParams.get('article');
  const [articleData, setArticleData] = useState<ArticlePreviewInterface | null>(null);

  useEffect(() => {
    if (encodedArticleData) {
      try {
        console.log('Encoded article data:', encodedArticleData);
        // Decode the URL-encoded parameter first
        const decodedParam = decodeURIComponent(encodedArticleData);
        console.log('URL decoded data:', decodedParam);
        const decodedData = Base64.decode(decodedParam);
        console.log('Base64 decoded data:', decodedData);
        const article = JSON.parse(decodedData);
        console.log('Parsed article:', article);
        setArticleData(article);
      } catch (error) {
        console.error('Error decoding article data:', error);
        console.error('Encoded data was:', encodedArticleData);
      }
    } else {
      console.log('No encoded article data found');
    }
  }, [encodedArticleData]);

  if (!articleData) {
    return (
      <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
        <h2 className="mr-auto text-base font-medium" style={{ color: "red" }}>
          Article not found
        </h2>
        <Button variant="primary" onClick={() => window.close()}>
          <Lucide icon="CornerUpLeft" />
        </Button>
      </div>
    );
  }

  return (
    <>
             <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
         <h2 className="mr-auto text-base font-medium" style={{ color: "green" }}>
           Abstract View - {articleData.article_title}
         </h2>
         <Button variant="primary" onClick={() => window.close()}>
           <Lucide icon="CornerUpLeft" />
         </Button>
       </div>

      {/* BEGIN: Article Details */}
      <div className="col-span-12 overflow-auto intro-y lg:overflow-visible" style={{ width: '100%', overflowX: 'auto' }}>
        <div style={{ backgroundColor: "white", padding: 20, margin: 10 }}>
                     <div style={{ borderBottom: "1px solid #ddd", paddingBottom: "10px", marginBottom: "20px" }}>
             <h3 style={{ color: "#0000FF", fontSize: "18px", fontWeight: "bold" }}>
               {articleData.article_title}
             </h3>
             <p style={{ color: "#666", marginTop: "5px" }}>
               Article Type: {articleData.article_types?.length > 0 ? articleData.article_types[0].name : "Unknown"}
             </p>
             <p style={{ color: "#666" }}>
               Author(s): {articleData.author_name || "Unknown"}
             </p>
             <p style={{ color: "#666" }}>
               Volume: {articleData.volume_issue?.length > 0 ? articleData.volume_issue[0].volume : "N/A"} | 
               Issue: {articleData.volume_issue?.length > 0 ? articleData.volume_issue[0].issue : "N/A"}
             </p>
           </div>

          <div style={{ 
            border: "1px solid #ccc", 
            padding: "15px", 
            backgroundColor: "#f9f9f9",
            borderRadius: "5px",
            marginBottom: "20px"
          }}>
            <h4 style={{ 
              fontSize: "16px", 
              fontWeight: "bold", 
              marginBottom: "10px",
              color: "#333"
            }}>
              Abstract:
            </h4>
            <div style={{ 
              padding: "15px",
              backgroundColor: "white",
              border: "1px solid #ddd",
              borderRadius: "3px",
              minHeight: "100px",
              lineHeight: "1.6"
            }}>
              {articleData.abstract ? (
                <div dangerouslySetInnerHTML={{ __html: articleData.abstract }} />
              ) : (
                <span style={{ color: "#999", fontStyle: "italic" }}>
                  No abstract available for this article.
                </span>
              )}
            </div>
          </div>

          
        </div>
      </div>
      {/* END: Article Details */}
    </>
  );
}

export default Main; 