import { Link } from 'react-router-dom';
import { brand } from '../lib/media';

type BrandProps = {
  /** `light` renders the wordmark in white for dark surfaces. */
  tone?: 'dark' | 'light';
  className?: string;
  onClick?: () => void;
};

/** The official AfriSport Connect logo (newmaterial/AFRISPORT OFFICIAL LOGO MASTER.png) with wordmark and motto. */
export function Brand({ tone = 'dark', className = '', onClick }: BrandProps) {
  return (
    <Link
      className={`brand brand-${tone} ${className}`.trim()}
      to="/"
      aria-label="AfriSport Connect — home"
      onClick={onClick}
    >
      <img className="brand-mark" src={brand.mark} alt="" width={48} height={48} />
      <span className="brand-word">
        <b>
          AfriSport Connect<span className="brand-dot">.</span>
        </b>
        <small>CONNECT • EMPOWER • ELEVATE</small>
      </span>
    </Link>
  );
}
