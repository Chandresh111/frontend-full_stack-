import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div>
    <h1>404 – Page not found</h1>
    <p>The page you’re looking for doesn’t exist.</p>
    <p>
      <Link to="/feed">Go to your feed</Link> or{' '}
      <Link to="/">back to home</Link>.
    </p>
  </div>
);

export default NotFoundPage;