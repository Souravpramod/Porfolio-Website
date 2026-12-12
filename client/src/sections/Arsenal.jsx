import SectionHead from '../components/common/SectionHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { useCollection } from '../hooks/useCollection.js';
import { api } from '../services/api.js';
import { skillGroups as staticSkills } from '../data/content.js';

export default function Arsenal() {
  const { data } = useCollection(api.skills);
  const groups = data || staticSkills;

  return (
    <section className="section section--tight" id="arsenal">
      <div className="container">
        <SectionHead index="06" eyebrow="Technical Arsenal">
          No percentages. Tools grouped by what they do — and what I've used them for.
        </SectionHead>

        <div className="arsenal">
          {groups.map((g, i) => (
            <Reveal key={g.group} delay={i % 3}>
              <div className="arsenal__group">
                <h3 className="mono arsenal__name">{g.group}</h3>
                <ul className="arsenal__list">
                  {g.skills.map((s) => (
                    <li key={s} className="arsenal__item">{s}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
