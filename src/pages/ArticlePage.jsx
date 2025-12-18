import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import './articlePage.css'
export default function ArticlePage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data.article);
      } catch (err) {
        console.error("Article fetch failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  if (loading) return <div className="article-loading">Loading...</div>;
  if (!article) return <div className="article-loading">Article not found</div>;

  return (
    <div className="article-page">
      <div className="article-container">

        {/* Topic */}
        <p className="article-topic">
          {article.topicName}
        </p>

        {/* Title */}
        <h1 className="article-title">
          {article.title}
        </h1>

        {/* Summary */}
        <p className="article-summary">
          {article.summary}
        </p>

        {/* Image */}
        <div className="article-image-wrapper">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="article-image"
          />
        </div>

        {/* Content */}
        <div className="article-content">
          {article.content.split("\n").map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {/* Tags */}
        {article.tags?.length > 0 && (
          <div className="article-tags">
            {article.tags.map((tag, i) => (
              <span key={i}>#{tag}</span>
            ))}
          </div>
        )}

        {/* Source */}
        <div className="article-source">
          Source: <strong>{article.sourceName}</strong>
        </div>

        {/* Back */}
        <Link to="/" className="back-link">
          ← Back to Feed
        </Link>

      </div>
    </div>
  );
}
