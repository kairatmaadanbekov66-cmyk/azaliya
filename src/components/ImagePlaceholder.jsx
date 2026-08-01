import { Image } from 'lucide-react';

export default function ImagePlaceholder({ label, className = '', style }) {
  return (
    <div
      className={`image-placeholder ${className}`.trim()}
      style={style}
      role="img"
      aria-label={label}
    >
      <Image aria-hidden="true" strokeWidth={1.6} />
      <span className="image-placeholder-caption">{label}</span>
    </div>
  );
}
