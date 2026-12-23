import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Reveal({ children, className = '' }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
