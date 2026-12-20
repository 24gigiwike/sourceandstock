import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
  caption,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-soft-sage/60 border border-border-grey ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy={src.startsWith('http') ? 'no-referrer' : undefined}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-soft-sage to-warm-ivory p-6 text-center">
            <ImageOff className="h-6 w-6 text-evergreen/60 mb-2" aria-hidden="true" />
            <p className="font-serif text-lg text-evergreen">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs tracking-wide text-muted-grey">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
