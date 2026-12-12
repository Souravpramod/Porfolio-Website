import SectionHead from '../components/common/SectionHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { profile } from '../data/content.js';

const FACTS = [
  { k: 'Based in', v: 'Bengaluru, Karnataka, India' },
  { k: 'Degree', v: 'B.Tech CSE — Amrita Vishwa Vidyapeetham' },
  { k: 'Focus', v: 'Full-Stack Engineering • Deep Learning • Computer Vision ' },
  { k: 'Next', v: 'Full-stack roles building AI-enabled products' },
];

export default function About() {
  return (
    <section className="section section--tight" id="about">
      <div className="container about">
        <div className="about__media">
          <Reveal className="about__frame">
            <img
              src="/img/portrait.webp"
              alt="Portrait of Sourav Pramod"
              width="390"
              height="508"
              loading="lazy"
            />
            <span className="about__frame-line" aria-hidden="true" />
          </Reveal>
        </div>

        <div className="about__body">
          <SectionHead index="08" eyebrow="About">
            Engineer first. The models matter because the problems do.
          </SectionHead>

          <Reveal>
            <p className="lead">
              I'm a Computer Science Engineering graduate working across full-stack engineering and applied AI. 
              I build complete web applications with the MERN stack and Python — authentication, payments, media, dashboards, and REST APIs
              — alongside LLM orchestration, RAG pipelines, and agentic workflows.
            </p>
          </Reveal>
          <Reveal delay={1}>
            <p className="lead about__p2">
              At Ignitarium, I also shipped production computer vision for automotive and semiconductor clients: 
              YOLO pick-and-place models, MobileNetV2 safety classifiers, and ONNX edge pipelines 
              — because a model that lives in a notebook solves nothing
            </p>
          </Reveal>

          <Reveal delay={2}>
            <dl className="about__facts">
              {FACTS.map((f) => (
                <div key={f.k} className="about__fact">
                  <dt className="mono faint">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
