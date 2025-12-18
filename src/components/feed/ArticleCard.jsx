import { Link } from 'react-router-dom';
import './ArticleCard.css';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const ArticleCard = ({ article, isSaved, onToggleSave, isFeatured }) => {
  return (
    <article className={`article-card ${isFeatured ? 'featured' : ''}`}>
      {article.imageUrl && (
        <div className="card-image-container">
          <img
            src={article.imageUrl}
            alt={article.title}
            onError={(e) => {
              e.target.src = 'https://placehold.co/600x400?text=Image+Unavailable';
            }}
          />
        </div>
      )}

      <div className="card-content">
        <div className="card-meta-top">
          <span className="card-topic">{article.topic?.name}</span>
          <span>{formatDate(article.publishedAt)}</span>
        </div>

        <h2 className="card-title">{article.title}</h2>
        <p className="card-summary">{article.summary}</p>

        <div className="card-footer">
          <span className="card-read-time">
            {article.readingTimeMinutes} min read
          </span>

          <div className="card-actions">
            <Link to={`/feed/${article._id}`} className="button primary small">
              Read More
            </Link>
            <button
              className="button secondary small"
              onClick={() => onToggleSave(article._id)}
            >
              {isSaved ? 'Unsave' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
