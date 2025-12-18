import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getTopics } from '../services/topicsApi';
import { getArticles } from '../services/articleApi';
import {
  getReadingList,
  saveArticleToReadingList,
  removeArticleFromReadingList,
} from '../services/readingListApi';
import useAuth from '../hooks/useAuth';

import TopicFilter from '../components/feed/TopicFilter';
import ArticleList from '../components/feed/ArticleList';

import './FeedPage.css';

const FeedPage = () => {
  const { isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedTopicSlug = searchParams.get('topic') || 'all';

  const [topics, setTopics] = useState([]);
  const [articles, setArticles] = useState([]);
  const [savedIds, setSavedIds] = useState(new Set());

  const [loadingArticles, setLoadingArticles] = useState(true);
  const [loadingTopics, setLoadingTopics] = useState(true);
  const [loadingSaved, setLoadingSaved] = useState(false);
  const [error, setError] = useState('');

  // Fetch Topics
  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const res = await getTopics();
        setTopics(res.data.topics || []);
      } catch {
        setError('Failed to load topics');
      } finally {
        setLoadingTopics(false);
      }
    };
    fetchTopics();
  }, []);

  // Fetch Articles
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoadingArticles(true);
        const params = {};
        if (selectedTopicSlug !== 'all') {
          params.topic = selectedTopicSlug;
        }
        const res = await getArticles(params);
        setArticles(res.data.items || []);
      } catch {
        setError('Failed to load articles');
      } finally {
        setLoadingArticles(false);
      }
    };
    fetchArticles();
  }, [selectedTopicSlug]);

  // Fetch Saved Articles
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchSaved = async () => {
      try {
        setLoadingSaved(true);
        const res = await getReadingList();
        setSavedIds(new Set(res.data.items.map(a => a._id)));
      } finally {
        setLoadingSaved(false);
      }
    };

    fetchSaved();
  }, [isAuthenticated]);

  // Toggle Save
  const handleToggleSave = async (articleId) => {
    if (!isAuthenticated) {
      alert('Please login to save articles');
      return;
    }

    const updated = new Set(savedIds);
    if (updated.has(articleId)) {
      await removeArticleFromReadingList(articleId);
      updated.delete(articleId);
    } else {
      await saveArticleToReadingList(articleId);
      updated.add(articleId);
    }
    setSavedIds(updated);
  };

  const pageTitle =
    selectedTopicSlug === 'all'
      ? 'The Latest News Headlines'
      : `${selectedTopicSlug.charAt(0).toUpperCase() + selectedTopicSlug.slice(1)} Feed`;

  return (
    <div className="feed-page-container">
      <h1 className="feed-page-title">{pageTitle}</h1>
      <p className="feed-page-subtitle">
        Choose a category to refine your feed.
      </p>

      {!loadingTopics && (
        <TopicFilter
          topics={topics}
          selectedSlug={selectedTopicSlug}
          onSelect={(slug) => {
            searchParams.set('topic', slug);
            navigate(`/feed?${searchParams.toString()}`);
          }}
        />
      )}

      {error && <div className="error-text">{error}</div>}

      <ArticleList
        articles={articles}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        loading={loadingArticles || loadingSaved}
      />
    </div>
  );
};

export default FeedPage;
