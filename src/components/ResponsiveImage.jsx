import manifest from '../content/media-manifest.json'

const BASE = '/media/img/'

/**
 * <picture> with WebP srcset + JPEG fallback, intrinsic size from the media
 * manifest (no layout shift), lazy by default.
 */
export default function ResponsiveImage({
  name,
  alt,
  sizes = '100vw',
  focus = '50% 50%',
  eager = false,
  className = '',
  style,
  ...rest
}) {
  const meta = manifest.images[name]
  if (!meta) {
    if (import.meta.env.DEV) console.warn(`[ResponsiveImage] unknown image: ${name}`)
    return null
  }
  const srcSet = meta.widths.map((w) => `${BASE}${name}-${w}.webp ${w}w`).join(', ')
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img
        src={`${BASE}${name}.jpg`}
        width={meta.w}
        height={meta.h}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        style={{ objectPosition: focus, backgroundColor: meta.color, ...style }}
        {...rest}
      />
    </picture>
  )
}
