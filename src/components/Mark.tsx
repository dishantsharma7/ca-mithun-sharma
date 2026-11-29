type MarkProps = {
  size?: number
}

/** The firm's engraved monogram plate — used in the header and footer. */
export function Mark({ size = 36 }: MarkProps) {
  return (
    <span
      className="mark"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="mark__inner" style={{ fontSize: Math.round(size * 0.42) }}>
        MS
      </span>
    </span>
  )
}
