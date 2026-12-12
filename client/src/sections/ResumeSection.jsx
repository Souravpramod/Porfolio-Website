import SectionHead from '../components/common/SectionHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { DownloadIcon } from '../components/common/ProjectArrows.jsx';
import { profile } from '../data/content.js';
import { useCollection } from '../hooks/useCollection.js';
import { api } from '../services/api.js';
import { education as staticEdu, certifications as staticCerts } from '../data/content.js';

export default function ResumeSection() {
  const { data: eduData } = useCollection(api.education);
  const { data: certData } = useCollection(api.certifications);
  const education = eduData || staticEdu;
  const certifications = certData || staticCerts;

  return (
    <section className="section" id="resume">
      <div className="container">
        <SectionHead index="09" eyebrow="Resume">
          The one-page version of everything above — experience, projects, education, and
          certifications as submitted.
        </SectionHead>

        <Reveal>
          <div className="resume-cta card">
            <div>
              <h3 className="h3">Sourav Pramod — Software Engineer</h3>
              <p className="muted">
                {profile.email} · {profile.phone} · {profile.location}
              </p>
            </div>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--primary">
              <DownloadIcon /> Download Resume (PDF)
            </a>
          </div>
        </Reveal>

        <div className="resume__cols">
          <Reveal>
            <div className="resume__block">
              <h3 className="mono resume__heading">Education</h3>
              <ul className="resume__list">
                {education.map((e) => (
                  <li key={`${e.institution}-${e.credential}`} className="resume__item">
                    <p className="resume__title">{e.credential}</p>
                    <p className="muted">{e.institution}</p>
                    <p className="mono faint">{e.period}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="resume__block">
              <h3 className="mono resume__heading">Certifications</h3>
              <ul className="resume__list">
                {certifications.map((c) => (
                  <li key={c.title} className="resume__item">
                    <p className="resume__title">{c.title}</p>
                    <p className="muted">{c.issuer}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
