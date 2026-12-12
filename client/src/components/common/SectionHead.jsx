import Reveal from './Reveal.jsx';

export default function SectionHead({ index, eyebrow, title, children }) {
  return (
    <Reveal className="section-head">
      {index && <span className="rule-index" aria-hidden="true"><span className="index">{index}</span></span>}
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h2">{title}</h2>
      {children && <p className="lead">{children}</p>}
    </Reveal>
  );
}
