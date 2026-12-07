interface QrCodeSvgProps {
  seed: string;
}

/** Deterministic decorative QR matrix for the 1-click Freebie pickup pass */
export function QrCodeSvg({ seed }: QrCodeSvgProps) {
  const size = 11;
  const cells: { x: number; y: number }[] = [];

  let hash = 7;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 37 + seed.charCodeAt(i)) % 9973;
  }

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const inTopLeft = x < 3 && y < 3;
      const inTopRight = x >= size - 3 && y < 3;
      const inBottomLeft = x < 3 && y >= size - 3;

      if (inTopLeft || inTopRight || inBottomLeft) {
        const lx = x >= size - 3 ? x - (size - 3) : x;
        const ly = y >= size - 3 ? y - (size - 3) : y;
        if (lx === 0 || lx === 2 || ly === 0 || ly === 2 || (lx === 1 && ly === 1)) {
          cells.push({ x, y });
        }
        continue;
      }

      const bit = ((hash + x * 13 + y * 29 + x * y * 7) % 5) < 2;
      if (bit) {
        cells.push({ x, y });
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="h-28 w-28 rounded-xl border border-cobalt/20 bg-white p-2"
      role="img"
      aria-label={`QR Code pour le pass ${seed}`}
    >
      {cells.map((c) => (
        <rect
          key={`${c.x}-${c.y}`}
          x={c.x}
          y={c.y}
          width="0.9"
          height="0.9"
          rx="0.15"
          fill="#191B24"
        />
      ))}
    </svg>
  );
}
