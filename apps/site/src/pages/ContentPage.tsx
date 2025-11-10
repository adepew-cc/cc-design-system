import React from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkToc from 'remark-toc';
import remarkBreaks from 'remark-breaks';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeHighlight from 'rehype-highlight';
import { Button } from '@clearcompany/clearco-ui';
import { useContentPage } from '../hooks/useContent';
import 'highlight.js/styles/github-dark.css';
import './ContentPage.css';

type MarkdownCodeProps = HTMLAttributes<HTMLElement> & {
  inline?: boolean;
  className?: string;
  children?: ReactNode;
  node?: unknown;
};

const markdownComponents: Components = {
  code({ inline, className, children, node, ...rest }: MarkdownCodeProps) {
    const match = /language-(\w+)/.exec(className || '');
    if (!inline && match) {
      return (
        <pre className={className}>
          <code className={className} {...rest}>
            {children}
          </code>
        </pre>
      );
    }

    return (
      <code className={className} {...rest}>
        {children}
      </code>
    );
  },
  h1: ({ node, ...props }) => <h1 {...props} />,
  h2: ({ node, ...props }) => <h2 {...props} />,
  h3: ({ node, ...props }) => <h3 {...props} />,
  h4: ({ node, ...props }) => <h4 {...props} />,
  h5: ({ node, ...props }) => <h5 {...props} />,
  h6: ({ node, ...props }) => <h6 {...props} />,
  ul: ({ node, children, ...props }) => {
    const childArray = React.Children.toArray(children);
    const isToc = childArray.some((child) => {
      if (!React.isValidElement(child)) {
        return false;
      }
      const grandChildren = React.Children.toArray(child.props.children);
      return grandChildren.some(
        (grandChild) =>
          React.isValidElement(grandChild) &&
          typeof grandChild.props?.href === 'string' &&
          grandChild.props.href.startsWith('#'),
      );
    });

    return (
      <ul className={isToc ? 'markdown-toc' : undefined} {...props}>
        {children}
      </ul>
    );
  },
};

export function ContentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Extract full path from location, removing leading slash
  // e.g., "/brand-guidelines/color-palette" -> "brand-guidelines/color-palette"
  // Exclude root and components routes
  const pathname = location.pathname.replace(/^\//, '').replace(/\/$/, '');
  
  // Don't treat empty path or components as content pages
  if (!pathname || pathname === 'components') {
    return <div className="content-page__error">Page not found</div>;
  }
  
  const slug = pathname;
  
  const { data, isLoading, error } = useContentPage(slug);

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
              {page.hero.actions.map((action, index) => {
                const variant =
                  action.variant === 'ghost'
                    ? 'tertiary'
                    : action.variant === 'secondary'
                      ? 'secondary'
                      : 'primary';

                return (
                  <Button
                    key={index}
                    variant={variant}
                    onClick={() => {
                      if (action.href.startsWith('http')) {
                        window.open(action.href, '_blank', 'noopener,noreferrer');
                        return;
                      }
                      navigate(action.href);
                    }}
                  >
                    {action.label}
                  </Button>
                );
              })}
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
              <ReactMarkdown
                remarkPlugins={[
                  remarkGfm,
                  remarkBreaks,
                  [remarkToc, { heading: 'toc|table[ -]of[ -]contents?', tight: true }],
                ]}
                rehypePlugins={[
                  rehypeSlug,
                  [
                    rehypeAutolinkHeadings,
                    {
                      behavior: 'append',
                      properties: {
                        className: ['anchor-link'],
                        ariaLabel: 'Link to this section',
                      },
                      content: {
                        type: 'element',
                        tagName: 'span',
                        properties: { className: ['anchor-icon'] },
                        children: [{ type: 'text', value: '#' }],
                      },
                    },
                  ],
                  rehypeHighlight,
                ]}
                components={markdownComponents}
              >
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

