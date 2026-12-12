import { profile, credentials } from '../data/content.js';
import HeroCanvas from '../components/common/HeroCanvas.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  ArrowIcon,
  DownloadIcon,
} from '../components/common/ProjectArrows.jsx';

export default function Hero() {
  const { theme } = useTheme();

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <Reveal>
            <p className="eyebrow">Full-Stack Software Engineer</p>
          </Reveal>

          <Reveal delay={1}>
            <h1 className="display hero__title">
              Building intelligent systems that solve{' '}
              <span className="hero__title-accent">real problems.</span>
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="lead hero__desc">
              I build scalable full-stack applications with Node.js, Express, React, MongoDB, and Python, integrating AI/ML features from LLM and RAG workflows to YOLO and ONNX edge deployment.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="hero__actions">
              <a href="#work" className="btn btn--primary">
                View Selected Work <ArrowIcon />
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--ghost">
                <DownloadIcon /> Download Resume
              </a>
            </div>
          </Reveal>

          <Reveal delay={4}>
            <div className="hero__social">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hero__social-link">
                <GithubIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hero__social-link">
                <LinkedinIcon />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="hero__social-link">
                <MailIcon />
              </a>
              <span className="hero__social-line" aria-hidden="true" />
            </div>
          </Reveal>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <Reveal delay={2} className="hero__visual-frame">
            <HeroCanvas theme={theme} />
            <div className="hero__visual-hud">
              <span className="mono">object: water_body</span>
              <span className="mono accent">mask IoU 0.91</span>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container">
        <Reveal delay={5}>
          <ul className="cred-strip" aria-label="Credentials">
            {credentials.map((c) => (
              <li key={c.label} className="cred-strip__item">
                <span className="cred-strip__label">{c.label}</span>
                <span className="cred-strip__detail mono">{c.detail}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
