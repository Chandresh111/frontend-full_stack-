const TopicFilter = ({ topics, selectedSlug, onSelect }) => {
  return (
    <div className="topic-filter">
      <button
        onClick={() => onSelect('all')}
        className={selectedSlug === 'all' ? 'active' : ''}
      >
        All
      </button>

      {topics.map((topic) => (
        <button
          key={topic._id}
          onClick={() => onSelect(topic.slug)}
          className={selectedSlug === topic.slug ? 'active' : ''}
        >
          {topic.name}
        </button>
      ))}
    </div>
  );
};

export default TopicFilter;
