import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';

export function NotFoundPage() {
  return (
    <section className="not-found section-shell section-white">
      <span className="eyebrow"><i className="accent-dot" /> 404 / Not found</span>
      <h1>This page is<br /><em>not on the plan.</em></h1>
      <p>The address may have changed. Return to the studio home page or explore the project archive.</p>
      <div className="not-found-actions"><Link className="button button-dark" to="/">Back to home <ArrowIcon /></Link><Link className="text-link" to="/projects">Explore projects <ArrowIcon /></Link></div>
    </section>
  );
}
