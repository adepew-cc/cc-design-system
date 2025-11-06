import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useContentPage } from '../hooks/useContent';
import './ContentPage.css';

export function ContentPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, error } = useContentPage(slug || '');

  if (isLoading) {
    return <div className="content-page__loading">Loading...</div>;
  }

  if (error) {
    return <div className="content-page__error">Error loading page: {error.message}</div>;
  }

  if (!data) {
    return <div className="content-page__error">Page not found</div>;
  }

  const { page } = data;

  return (
    <div className="content-page">
      {page.hero && (
        <header className="content-page__hero">
          {page.hero.eyebrow && (
            <div className="content-page__eyebrow">{page.hero.eyebrow}</div>
          )}
          <h1 className="content-page__title">{page.hero.title}</h1>
          {page.hero.description && (
            <p className="content-page__description">{page.hero.description}</p>
          )}
          {page.hero.actions && page.hero.actions.length > 0 && (
            <div className="content-page__actions">
              {page.hero.actions.map((action, index) => (
                <a
                  key={index}
                  href={action.href}
                  className={`button button--${action.variant || 'primary'}`}
                >
                  {action.label}
                </a>
              ))}
            </div>
          )}
        </header>
      )}

      <article className="content-page__article">
        {page.sections.map((section) => (
          <section key={section.id} className="content-section">
            {section.title && <h2 className="content-section__title">{section.title}</h2>}
            {section.description && (
              <p className="content-section__description">{section.description}</p>
            )}
            <div className="content-section__body">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {section.body}
              </ReactMarkdown>
            </div>
          </section>
        ))}
      </article>

      {page.lastUpdated && (
        <footer className="content-page__footer">
          Last updated: {new Date(page.lastUpdated).toLocaleDateString()}
        </footer>
      )}
    </div>
  );
}

