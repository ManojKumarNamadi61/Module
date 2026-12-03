import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';

export function NotFoundPage() {
  return (
    <section className="not-found section-white page-gutter">
      <span className="eyebrow">
        <i className="accent-dot" aria-hidden="true" />
        404 · Not Found
      </span>
      <h1>This page is not on the plan.</h1>
      <p>The page you requested may have moved. Return to the studio home page or explore the project archive.</p>
      <div className="not-found-actions">
        <Link className="button button-dark" to="/">
          Back to Home <ArrowIcon />
        </Link>
        <Link className="text-link" to="/projects">
          Explore Projects <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
