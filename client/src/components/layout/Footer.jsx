import { profile } from '../../data/content.js';
import { GithubIcon, LinkedinIcon, MailIcon, ArrowIcon } from '../common/ProjectArrows.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <a href={`mailto:${profile.email}`} className="footer__cta">
            <span className="h3">{profile.email}</span>
            <ArrowIcon size={20} />
          </a>
          <div className="footer__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="footer__icon">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="footer__icon">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="footer__icon">
              <MailIcon />
            </a>
          </div>
        </div>
        <div className="footer__bottom mono faint">
          <span>© {new Date().getFullYear()} Sourav Pramod</span>
          <span>Bengaluru, Karnataka, India</span>
          <span>Designed &amp; built with intent</span>
        </div>
      </div>
    </footer>
  );
}
