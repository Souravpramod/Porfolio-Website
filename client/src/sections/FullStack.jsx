import SectionHead from '../components/common/SectionHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/common/ProjectArrows.jsx';

const LAYERS = [
  { name: 'EJS Views', role: 'Server-rendered storefront & admin UI', icon: '◫' },
  { name: 'Express API', role: 'RESTful routing, controllers, validation', icon: '⇄' },
  { name: 'Node.js Runtime', role: 'Sessions, auth guards, business logic', icon: '⬢' },
  { name: 'MongoDB · Mongoose', role: 'Products, orders, users, inventory', icon: '⛁' },
  { name: 'Razorpay · Cloudinary', role: 'Payments & media pipeline', icon: '⌁' },
];

export default function FullStack() {
  return (
    <section className="section section--tight" id="fullstack">
      <div className="container fullstack">
        <div className="fullstack__copy">
          <SectionHead index="07" eyebrow="Full-Stack Engineering">
            Beyond the notebook. Comizon proves I can take a product from Mongoose schema to
            Razorpay checkout — authentication, sessions, admin modules and all.
          </SectionHead>

          <Reveal>
            <div className="case__links">
              <Link to="/projects/comizon-comic-store" className="btn btn--primary btn--sm">
                Explore Comizon <ArrowIcon />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={1} className="fullstack__diagram">
          <div className="arch" role="img" aria-label="Comizon architecture: EJS views to Express API to Node.js to MongoDB with Razorpay and Cloudinary integrations">
            {LAYERS.map((layer, i) => (
              <div key={layer.name} className="arch__layer-wrap">
                <div className="arch__layer">
                  <span className="arch__icon" aria-hidden="true">{layer.icon}</span>
                  <div>
                    <p className="arch__name mono">{layer.name}</p>
                    <p className="arch__role">{layer.role}</p>
                  </div>
                  <span className="arch__depth mono faint">L{i + 1}</span>
                </div>
                {i < LAYERS.length - 1 && (
                  <div className="arch__connector" aria-hidden="true">
                    <span className="arch__line" />
                    <span className="arch__pulse" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
