import ArticleCard from './ArticleCard';
import './ArticleList.css';

const ArticleList = ({ articles, savedIds, onToggleSave, loading }) => {
  if (loading) return <div>Loading articles...</div>;
  if (!articles.length) return <div>No articles found.</div>;

  return (
    <div className="article-list">
      {articles.map((article, index) => (
        <ArticleCard
          key={article._id}
          article={article}
          isSaved={savedIds.has(article._id)}
          onToggleSave={onToggleSave}
          isFeatured={index === 0}
        />
      ))}
    </div>
  );
};

export default ArticleList;
