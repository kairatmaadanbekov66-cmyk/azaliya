import { Flower2 } from 'lucide-react';
import { BRAND_NAME } from '../data/content';

// Interim wordmark until the owner sends the real logo file — typographic lockup modeled on
// the "AZALIYA / flowers" mark visible on their real packaging photos (public/images/promos).
// "two" is part of the name (second Azaliya shop), not decoration — never drop it.
export default function BrandMark({ withIcon = true, size = 'md' }) {
  return (
    <span className={`brand-mark brand-mark--${size}`}>
      {withIcon && <Flower2 aria-hidden="true" className="brand-mark-icon" />}
      <span className="brand-mark-type">
        <span className="brand-mark-name">{BRAND_NAME}</span>
        <span className="brand-mark-tag">flowers two</span>
      </span>
    </span>
  );
}
