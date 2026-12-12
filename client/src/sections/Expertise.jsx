import SectionHead from '../components/common/SectionHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { capabilities } from '../data/content.js';

export default function Expertise() {
  return (
    <section className="section section--tight" id="expertise">
      <div className="container">
        <SectionHead index="04" eyebrow="Engineering Intelligence">
          What I actually build today: scalable MERN apps, RESTful APIs, and AI pipelines 
          — LLMs, RAG, and vision models optimized for live deployment
        </SectionHead>

        <div className="cap-grid">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.title} delay={i % 3}>
              <article className="cap card">
                <span className="cap__num mono faint">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 cap__title">{cap.title}</h3>
                <p className="muted cap__body">{cap.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
