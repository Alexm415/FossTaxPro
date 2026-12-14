// A clean layout block that holds the place of a photo. No image is used.
export default function PhotoSlot({ label, ratio }) {
  return (
    <div className="photo-slot" style={{ aspectRatio: ratio }} role="img" aria-label={label}>
      <span className="photo-slot-badge">Placeholder</span>
      <span className="photo-slot-label">{label.replace('Photo placeholder: ', '')}</span>
      <span className="photo-slot-ratio">Photo goes here ({ratio.replace(' / ', ':')})</span>
    </div>
  )
}
