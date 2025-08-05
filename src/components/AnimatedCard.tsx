import type { ReactNode } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import './AnimatedCard.css';

interface AnimatedCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
}

export function AnimatedCard({ title, description, icon, className = '' }: AnimatedCardProps) {
  const { handleCardHover } = useGSAP();

  return (
    <div
      className={`animated-card ${className}`}
      onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
      onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
    >
      {icon && (
        <div className="animated-card__icon-container">
          {icon}
        </div>
      )}
      <h3 className="animated-card__title">{title}</h3>
      <p className="animated-card__description">{description}</p>
    </div>
  );
}

export default AnimatedCard;
