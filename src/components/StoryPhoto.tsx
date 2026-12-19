import { useState, type ReactNode } from 'react';

type StoryPhotoProps = {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  /** Rendered instead when the file is not there yet. */
  fallback?: ReactNode;
};

/**
 * A photo slot that may not have its file yet. If the image fails to load the
 * figure is swapped for `fallback`, so a page never shows a broken image.
 */
export function StoryPhoto({ src, alt, className = '', caption, fallback = null }: StoryPhotoProps) {
  const [missing, setMissing] = useState(false);

  if (missing) return <>{fallback}</>;

  return (
    <figure className={`story-photo ${className}`.trim()}>
      <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setMissing(true)} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
