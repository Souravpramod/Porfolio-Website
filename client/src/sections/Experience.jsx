import { useState } from 'react';
import SectionHead from '../components/common/SectionHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { useCollection } from '../hooks/useCollection.js';
import { api } from '../services/api.js';
import { experience as staticExperience } from '../data/content.js';

const V5_NOTE = 'v5 family — robotics: pick-and-place detection · refined stability & bounding-box precision';
const V8_NOTE = 'v8 family — safety: PPE & industrial monitoring · refined stability & bounding-box precision';

const ROLE_META = {
  Brototype: {
    chips: {
      ariaLabel: 'Core engineering focus',
      label: 'focus',
      items: ['Full-Stack', 'Applied AI'],
    },
    selector: {
      ariaLabel: 'Core systems built at Brototype',
      label: 'systems built',
      items: [
        { name: 'MERN Stack', note: 'full-stack — MongoDB, Express.js, React & Node.js · scalable web applications' },
        { name: 'Microservices', note: 'architecture — modular services & Advanced JavaScript · simulated office workflow' },
        { name: 'DSA & HLD', note: 'optimization — algorithmic backend routing & high-level design · production code quality' },
        { name: 'Type Safety', note: 'reliability — strict type contracts & industry best practices · maintainable codebases' },
        { name: 'Query Tuning', note: 'databases — optimized backend routing & database queries · faster response times' },
        { name: 'RAG Systems', note: 'applied AI — knowledge-based retrieval pipelines · grounded, accurate LLM outputs' },
        { name: 'Agentic AI', note: 'LLM orchestration — multi-step agentic workflows · rigorous eval & debugging protocols' },
      ],
    },
  },
  Ignitarium: {
    chips: {
      ariaLabel: 'Industry clients',
      label: 'clients',
      items: ['Renesas', 'Honda Motors'],
    },
    selector: {
      ariaLabel: 'YOLO variants tuned at Ignitarium',
      label: 'models tuned',
      items: [
        { name: 'YOLOv5n', note: V5_NOTE },
        { name: 'YOLOv5m', note: V5_NOTE },
        { name: 'YOLOv5-tiny', note: V5_NOTE },
        { name: 'YOLOv8n', note: V8_NOTE },
        { name: 'YOLOv8s', note: V8_NOTE },
        { name: 'YOLOv8m', note: V8_NOTE },
      ],
    },
  },
};

export default function Experience() {
  const { data } = useCollection(api.experience);
  const items = data || staticExperience;
  const [activeByCompany, setActiveByCompany] = useState({});

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead index="05" eyebrow="Experience">
          Where the work happened — inside an engineering team, against client deployment
          constraints.
        </SectionHead>

        {items.map((job, idx) => (
          <Reveal key={job.company}>
            <article className="xp card">
              <header className="xp__head">
                <div>
                  <p className="mono accent xp__period">{job.period}</p>
                  <h3 className="h2 xp__company">{job.company}</h3>
                  <p className="muted">{job.role} · {job.location}</p>
                </div>
                {ROLE_META[job.company]?.chips && (
                  <div className="xp__clients" aria-label={ROLE_META[job.company].chips.ariaLabel}>
                    <span className="mono faint">{ROLE_META[job.company].chips.label}</span>
                    {ROLE_META[job.company].chips.items.map((chip) => (
                      <span key={chip} className="xp__client-chip">{chip}</span>
                    ))}
                  </div>
                )}
              </header>

              <p className="lead xp__summary">{job.summary}</p>

              {/* Interactive model-family selector — the actual YOLO variants tuned */}
              {ROLE_META[job.company]?.selector && (() => {
                const { label, ariaLabel, items: tabs } = ROLE_META[job.company].selector;
                const activeIdx = activeByCompany[job.company] ?? 0;

                return (
                  <div className="xp__models" role="tablist" aria-label={ariaLabel}>
                    <span className="mono faint xp__models-label">{label}</span>
                    <div className="xp__model-row">
                      {tabs.map((tab, i) => (
                        <button
                          key={tab.name}
                          type="button"
                          role="tab"
                          aria-selected={activeIdx === i}
                          className={`xp__model mono ${activeIdx === i ? 'is-active' : ''}`}
                          onClick={() =>
                            setActiveByCompany((prev) => ({ ...prev, [job.company]: i }))
                          }
                        >
                          {tab.name}
                        </button>
                      ))}
                    </div>
                    <p className="mono faint xp__model-note" role="tabpanel">
                      {tabs[activeIdx].note}
                    </p>
                  </div>
                );
              })()}

              <ul className="xp__highlights">
                {job.highlights.map((h) => (
                  <li key={h}>
                    <span className="xp__bullet" aria-hidden="true">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="case__stack">
                {job.stack.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
