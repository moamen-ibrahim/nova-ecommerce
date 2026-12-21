import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found | NOVA', 'The page you are looking for could not be found. Browse the NOVA collection.');
  return (
    <div className="container page-head">
      <h1>Page not found</h1>
      <p className="lead">The page you're looking for doesn't exist or has moved.</p>
      <div><Button to="/">Back to home</Button></div>
    </div>
  );
}
