import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/common/Reveal.jsx';
import { ArrowIcon, ExternalIcon, GithubIcon } from '../components/common/ProjectArrows.jsx';
import { projects as staticProjects } from '../data/content.js';
import { api } from '../services/api.js';
import { useCollection } from '../hooks/useCollection.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data } = useCollection(api.projects);
  const project = (data || staticProjects).find((p) => p.slug === slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Sourav Pramod`;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', project.tagline);
    }
    return () => {
      document.title = 'Sourav Pramod — AI/ML Software Engineer';
    };
  }, [project]);

  if (!project) {
    return (
      <main className="section container project-missing">
        <p className="eyebrow">404</p>
        <h1 className="h2">Project not found.</h1>
        <p className="lead">The case study you're looking for doesn't exist (yet).</p>
        <Link to="/#work" className="btn btn--primary">
          Back to Selected Work <ArrowIcon />
        </Link>
      </main>
    );
  }

  const meta = [
    { k: 'Timeline', v: project.timeline },
    { k: 'Role', v: project.role },
    { k: 'Category', v: categoryLabel(project.category) },
  ].filter((m) => m.v);

  return (
    <main className="pdetail">
      {/* Hero */}
      <header className="pdetail__hero">
        <div className="container">
          <Reveal>
            <nav className="pdetail__crumb mono faint" aria-label="Breadcrumb">
              <Link to="/#work">Selected Work</Link>
              <span aria-hidden="true">/</span>
              <span>{project.category === 'ai-ml' ? 'AI/ML' : project.category === 'full-stack' ? 'Full-Stack' : 'Data/ML'}</span>
            </nav>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="display pdetail__title">{project.title}</h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="lead pdetail__tagline">{project.tagline}</p>
          </Reveal>
          <Reveal delay={3}>
            <div className="case__links pdetail__links">
              {project.links?.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                  <GithubIcon size={15} /> GitHub
                </a>
              )}
              {project.links?.live && (
                <a href={project.links.live} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                  <ExternalIcon size={15} /> Live Demo
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={4} className="pdetail__media">
            {project.image ? (
              <img src={project.image} alt={project.imageAlt || project.title} />
            ) : (
              <AbstractBanner category={project.category} title={project.title} />
            )}
          </Reveal>
        </div>
      </header>

      {/* Meta + narrative */}
      <div className="container pdetail__layout">
        <aside className="pdetail__meta">
          {meta.map((m) => (
            <div key={m.k} className="pdetail__meta-item">
              <p className="mono faint">{m.k}</p>
              <p>{m.v}</p>
            </div>
          ))}
          <div className="pdetail__meta-item">
            <p className="mono faint">Stack</p>
            <div className="case__stack">
              {project.stack.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </div>
        </aside>

        <div className="pdetail__body">
          {project.summary && (
            <Reveal as="section" className="pdetail__block">
              <h2 className="mono pdetail__label">Overview</h2>
              <p className="lead">{project.summary}</p>
            </Reveal>
          )}

          {project.problem && (
            <Reveal as="section" className="pdetail__block">
              <h2 className="mono pdetail__label">The Problem</h2>
              <p className="lead">{project.problem}</p>
            </Reveal>
          )}

          {project.solution && (
            <Reveal as="section" className="pdetail__block">
              <h2 className="mono pdetail__label">The Solution</h2>
              <p className="lead">{project.solution}</p>
            </Reveal>
          )}

          {project.architecture?.length > 0 && (
            <Reveal as="section" className="pdetail__block">
              <h2 className="mono pdetail__label">Architecture</h2>
              <ol className="arch-flow">
                {project.architecture.map((step, i) => {
                  const [head, ...rest] = step.split('—');
                  return (
                    <li key={step} className="arch-flow__step">
                      <span className="mono faint arch-flow__num">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <p className="arch-flow__head mono">{head.trim()}</p>
                        {rest.length > 0 && <p className="arch-flow__sub muted">{rest.join('—').trim()}</p>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          )}

          {project.features?.length > 0 && (
            <Reveal as="section" className="pdetail__block">
              <h2 className="mono pdetail__label">Key Features</h2>
              <ul className="pdetail__list">
                {project.features.map((f) => (
                  <li key={f}>
                    <span className="xp__bullet" aria-hidden="true">▸</span> {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.implementation?.length > 0 && (
            <Reveal as="section" className="pdetail__block">
              <h2 className="mono pdetail__label">Technical Implementation</h2>
              <ul className="pdetail__list">
                {project.implementation.map((f) => (
                  <li key={f}>
                    <span className="xp__bullet" aria-hidden="true">▸</span> {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.results?.length > 0 && (
            <Reveal as="section" className="pdetail__block">
              <h2 className="mono pdetail__label">Results</h2>
              <ul className="pdetail__results">
                {project.results.map((r) => (
                  <li key={r} className="card pdetail__result">{r}</li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>

      <div className="container pdetail__next">
        <NextProjectLink slug={slug} />
      </div>
    </main>
  );
}

function NextProjectLink({ slug }) {
  const { data } = useCollection(api.projects);
  const list = data || staticProjects;
  const idx = list.findIndex((p) => p.slug === slug);
  const next = list[(idx + 1) % list.length];
  if (!next || next.slug === slug) return null;
  return (
    <Link to={`/projects/${next.slug}`} className="card card--hover pdetail__next-card">
      <span className="mono faint">Next case study</span>
      <span className="h3">{next.title} <ArrowIcon /></span>
    </Link>
  );
}

function AbstractBanner({ category, title }) {
  const initials = title.split(' ').slice(0, 2).map((w) => w[0]).join('');
  return (
    <div className={`pdetail__abstract pdetail__abstract--${category}`} role="img" aria-label={`${title} abstract visual`}>
      <span className="mono faint pdetail__abstract-tag">/{slugify(title)}</span>
      <span className="pdetail__abstract-glyph" aria-hidden="true">{initials}</span>
      <div className="pdetail__abstract-grid" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${(i % 8) * 0.35}s` }} />
        ))}
      </div>
    </div>
  );
}

function categoryLabel(cat) {
  return { 'ai-ml': 'AI / ML', 'full-stack': 'Full-Stack', data: 'Data / ML' }[cat] || cat;
}

function slugify(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
