import { useEffect, useRef, useState } from 'react';
import type { ElevationArchetype } from '../data/projects';
import { ElevationPlate } from './ElevationPlate';

type MediaFrameProps = {
  src?: string;
  alt: string;
  archetype: ElevationArchetype;
  plateCode?: string;
  studyLabel?: string;
  tone?: 'light' | 'dark';
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
};

function getResponsiveSrcSet(src?: string): string | undefined {
  if (!src) return undefined;
  if (src.startsWith('/assets/optimized/') && src.endsWith('.webp') && !src.endsWith('-sm.webp')) {
    const smSrc = src.replace(/\.webp$/, '-sm.webp');
    return `${smSrc} 800w, ${src} 1600w`;
  }
  return undefined;
}

export function MediaFrame({
  src,
  alt,
  archetype,
  plateCode,
  studyLabel,
  tone = 'light',
  loading = 'lazy',
  priority = false,
  sizes = '(max-width: 768px) 96vw, 100vw',
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (!src || failed) {
    return (
      <ElevationPlate
        archetype={archetype}
        plateCode={plateCode}
        studyLabel={studyLabel}
        tone={tone}
        className={className}
      />
    );
  }

  const srcSet = getResponsiveSrcSet(src);

  return (
    <div
      className={`media-frame${tone === 'dark' ? ' media-frame-dark' : ''}${loaded ? ' is-loaded' : ''} ${className}`.trim()}
    >
      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        loading={priority ? 'eager' : loading}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        referrerPolicy="no-referrer"
        className={`media-frame-img ${imgClassName}`.trim()}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
