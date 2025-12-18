import { useEffect, useState } from 'react';
import {
  getReadingList,
  removeArticleFromReadingList,
} from '../services/readingListApi';
import ArticleCard from '../components/feed/ArticleCard';

const ReadingListPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchReadingList = async () => {
    try {
      setLoading(true);
      const res = await getReadingList();
      setItems(res.data.items || []);
    } catch (err) {
      console.error(err);
      setError('Failed to load your reading list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReadingList();
  }, []);

  const handleToggleSave = async (articleId) => {
    try {
      await removeArticleFromReadingList(articleId);
      setItems((prev) =>
        prev.filter((item) => item.article._id !== articleId)
      );
    } catch (err) {
      console.error(err);
      alert('Could not remove article from your reading list.');
    }
  };

  if (loading) return <div>Loading your reading list...</div>;
  if (error) return <div className="error-text">{error}</div>;

  if (!items.length) {
    return <div>You haven’t saved any articles yet.</div>;
  }

  return (
    <div>
      <h1>Your reading list</h1>
      <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '1rem' }}>
        Articles you’ve saved from your feed.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        {items.map((item) => (
          <ArticleCard
            key={item._id}
            article={item.article}
            isSaved
            onToggleSave={handleToggleSave}
          />
        ))}
      </div>
    </div>
  );
};

export default ReadingListPage;