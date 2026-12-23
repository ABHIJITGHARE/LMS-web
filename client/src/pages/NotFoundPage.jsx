import { Link } from 'react-router-dom';
const NotFoundPage = () => (
  <div className="not-found">
    <div className="nf-code">404</div>
    <h2>Page Not Found</h2>
    <p>The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn-primary">Go Home</Link>
  </div>
);
export default NotFoundPage;
