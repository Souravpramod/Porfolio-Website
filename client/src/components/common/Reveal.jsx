import { useReveal } from '../../hooks/useReveal.js';

/**
 * Scroll-reveal wrapper. `<Reveal delay={2}>` staggers by 60ms per step.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${delay ? `reveal--d${delay}` : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
