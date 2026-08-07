import { Flower2, Flower, Gift, Heart, Briefcase, Sparkles, Sun, PartyPopper } from 'lucide-react';

const CATEGORY_ICONS = {
  roses: Flower2,
  peonies: Flower,
  seasonal: Sun,
  combo: Gift,
  wedding: Heart,
  occasion: PartyPopper,
  corporate: Briefcase,
  style: Sparkles,
};

export default function ImagePlaceholder({ label, category, className = '', style }) {
  const Icon = CATEGORY_ICONS[category] ?? Flower2;
  const variant = category ? `image-placeholder--${category}` : '';

  return (
    <div
      className={`image-placeholder ${variant} ${className}`.trim()}
      style={style}
      role="img"
      aria-label={label}
    >
      <Icon aria-hidden="true" strokeWidth={1.3} />
      <span className="image-placeholder-caption">{label}</span>
    </div>
  );
}
