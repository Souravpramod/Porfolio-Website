import { Link } from 'react-router-dom';
import SectionHead from '../components/common/SectionHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { ArrowIcon, ExternalIcon, GithubIcon } from '../components/common/ProjectArrows.jsx';
import { useCollection } from '../hooks/useCollection.js';
import { api } from '../services/api.js';
import { projects as staticProjects } from '../data/content.js';
import ProjectCard from '../components/common/ProjectCard.jsx';

const featured = staticProjects.filter((p) => p.featured);
const rest = staticProjects.filter((p) => !p.featured);

export default function Work() {
  // API-first with bundled fallback; the two featured case studies are static
  // editorial layouts, so the collection drives the secondary list + links.
  const { data, loading, error } = useCollection(api.projects);
  const projects = data || staticProjects;
  const featuredProjects = featured.map(
    (f) => projects.find((p) => p.slug === f.slug) || f
  );
  const otherProjects = rest.map(
    (r) => projects.find((p) => p.slug === r.slug) || r
  );

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead index="01" eyebrow="Selected Work">
          Case studies, not screenshots. Each project pairs the problem with the engineering that
          solved it — and the numbers that prove it.
        </SectionHead>

        {error && !data && (
          <p className="faint mono" role="status">
            Unable to reach the API — showing bundled content.
          </p>
        )}

        {/* ---- Featured AI/ML case study ---- */}
        <FeaturedCaseStudy project={featuredProjects[0]} align="left" index="02" />

        {/* ---- Featured full-stack case study ---- */}
        <FeaturedCaseStudy project={featuredProjects[1]} align="right" index="03" />

        {/* ---- Secondary projects ---- */}
        <div className="work__grid">
          {otherProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i % 2}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCaseStudy({ project, align, index }) {
  if (!project) return null;
  const isAi = project.category === 'ai-ml';
  const visual = (
    <Reveal className={`case__media ${align === 'right' ? 'case__media--right' : ''}`}>
      <Link to={`/projects/${project.slug}`} aria-label={`Open case study: ${project.title}`}>
        {project.image ? (
          <img src={project.image} alt={project.imageAlt || project.title} loading="lazy" />
        ) : (
          <CaseVisual variant={project.category} />
        )}
        <span className="case__media-cta mono">
          Read case study <ArrowIcon />
        </span>
      </Link>
    </Reveal>
  );

  const body = (
    <Reveal className="case__body" delay={1}>
      <p className="mono faint case__index">{index}</p>
      <p className="eyebrow">
        {isAi ? 'Featured AI/ML Case Study' : 'Featured Full-Stack Build'}
      </p>
      <h3 className="h2">
        <Link to={`/projects/${project.slug}`} className="case__title">
          {project.title}
        </Link>
      </h3>
      <p className="lead">{project.tagline}</p>

      <dl className="case__meta">
        <div>
          <dt className="mono faint">Timeline</dt>
          <dd>{project.timeline}</dd>
        </div>
        <div>
          <dt className="mono faint">Role</dt>
          <dd>{project.role}</dd>
        </div>
      </dl>

      {project.results?.length > 0 && (
        <ul className="case__results">
          {project.results.slice(0, 3).map((r) => (
            <li key={r}>
              <span className="case__check" aria-hidden="true">▸</span> {r}
            </li>
          ))}
        </ul>
      )}

      <div className="case__stack">
        {project.stack.map((s) => (
          <span key={s} className="tag">{s}</span>
        ))}
      </div>

      <div className="case__links">
        <Link to={`/projects/${project.slug}`} className="btn btn--primary btn--sm">
          Case Study <ArrowIcon />
        </Link>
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
  );

  return (
    <article className={`case ${align === 'right' ? 'case--flip' : ''}`}>
      {align === 'right' ? (
        <>
          {body}
          {visual}
        </>
      ) : (
        <>
          {visual}
          {body}
        </>
      )}
    </article>
  );
}

function CaseVisual({ variant }) {
  if (variant === 'full-stack') {
    return (
      <div className="case-visual" aria-hidden="true">
        <div className="case-visual__term mono">
          <span className="case-visual__dot" />
          <span className="case-visual__dot" />
          <span className="case-visual__dot" />
          <span className="case-visual__term-body">
            <span className="faint">$</span> npm run storefront
            <br />
            <span className="accent">▲ comizon</span> ready on :3000
            <br />
            <span className="faint">→</span> /api/orders · /api/inventory
            <br />
            <span className="faint">→</span> razorpay ✓ cloudinary ✓ mongo ✓
          </span>
        </div>
        <div className="case-visual__grid">
          <span /><span /><span />
          <span /><span className="case-visual__cell--accent" /><span />
          <span /><span /><span />
        </div>
      </div>
    );
  }
  // 'data' variant
  return (
    <div className="case-visual" aria-hidden="true">
      <div className="case-visual__bars">
        {[42, 68, 54, 88, 61, 96, 74, 83].map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} className={h >= 88 ? 'is-hot' : ''} />
        ))}
      </div>
      <p className="case-visual__metric mono">
        knn · k=7 <span className="accent">acc 0.96</span>
      </p>
    </div>
  );
}
