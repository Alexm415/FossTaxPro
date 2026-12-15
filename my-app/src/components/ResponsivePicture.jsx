// A <picture> with compressed WebP sources and a JPG fallback, plus 800w/1600w
// variants for srcset. The files are compressed, downsized copies of the
// originals Alexander supplied (same aspect ratio, no cropping or edits).
export default function ResponsivePicture({ name, alt, className, sizes, loading = 'lazy', fetchPriority }) {
  const b = `${import.meta.env.BASE_URL}img/`
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${b}${name}-800.webp 800w, ${b}${name}-1600.webp 1600w`}
        sizes={sizes}
      />
      <img
        className={className}
        src={`${b}${name}-1600.jpg`}
        srcSet={`${b}${name}-800.jpg 800w, ${b}${name}-1600.jpg 1600w`}
        sizes={sizes}
        alt={alt}
        width="1600"
        height="900"
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    </picture>
  )
}
