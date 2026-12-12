import { Link } from 'react-router-dom';
import { ArrowIcon } from './ProjectArrows.jsx';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card card--hover pcard">
      <div className="pcard__top">
        <span className="mono faint">{project.timeline}</span>
        <span className="tag">{categoryLabel(project.category)}</span>
      </div>
      <h3 className="h3 pcard__title">{project.title}</h3>
      <p className="pcard__tagline muted">{project.tagline}</p>
      <div className="pcard__stack">
        {project.stack.slice(0, 4).map((s) => (
          <span key={s} className="tag">{s}</span>
        ))}
        {project.stack.length > 4 && <span className="tag">+{project.stack.length - 4}</span>}
      </div>
      <span className="link-arrow pcard__cta">
        View case study <ArrowIcon />
      </span>
    </Link>
  );
}

function categoryLabel(cat) {
  return { 'ai-ml': 'AI/ML', 'full-stack': 'Full-Stack', data: 'Data / ML' }[cat] || cat;
}
