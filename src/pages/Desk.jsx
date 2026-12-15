import { useParams } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import ArticleDesk from './ArticleDesk.jsx';
import JobsDesk from './JobsDesk.jsx';
import { validDeskSlugs } from './deskData.js';

export default function Desk() {
  const { slug } = useParams();

  if (!validDeskSlugs.includes(slug)) {
    return (
      <main className="desk-page desk-page--404" data-page data-out>
        <h1 className="t-display-lg">PAGE NOT FOUND. THEN → NOW → NOWHERE.</h1>
        <Button variant="outline" to="/journal">
          RETURN TO JOURNAL
        </Button>
      </main>
    );
  }

  if (slug === 'jobs') return <JobsDesk />;
  return <ArticleDesk slug={slug} />;
}
