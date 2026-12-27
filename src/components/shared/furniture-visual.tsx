import { cn } from '@/lib/utils'
import type { ImageAsset } from '@/features/catalog/types'
export function FurnitureVisual({
  asset,
  className,
  priority = false,
}: {
  asset: ImageAsset
  className?: string
  priority?: boolean
}) {
  return (
    <div
      role="img"
      aria-label={asset.alt}
      data-priority={priority}
      className={cn(
        'furniture-visual overflow-hidden',
        `visual-${asset.theme}`,
        asset.src ? 'has-image' : 'is-placeholder',
        className,
      )}
    >
      {asset.src ? (
        <img
          src={asset.src}
          srcSet={asset.srcSet ?? `${asset.src} 1600w`}
          sizes="(max-width: 768px) 100vw, 50vw"
          alt={asset.alt}
          width={asset.width ?? 1600}
          height={asset.height ?? 1200}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
            event.currentTarget.parentElement?.classList.add('image-fallback')
          }}
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <span className="visual-shadow" />
          <span className="visual-object" />
        </>
      )}
    </div>
  )
}
