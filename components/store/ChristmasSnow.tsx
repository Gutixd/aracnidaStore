'use client'

import { useChristmasSeason } from '@/lib/season'

/**
 * Copos de nieve suaves para la portada, solo en diciembre. Son CSS puro (sin
 * canvas ni librerías), no reciben clics y desaparecen si el visitante pidió
 * menos movimiento. Posiciones fijas para que no cambien en cada render.
 */
const FLAKES = [
  { left: 4, size: 10, dur: 14, delay: -2, drift: 30 },
  { left: 11, size: 6, dur: 11, delay: -7, drift: -20 },
  { left: 19, size: 8, dur: 16, delay: -11, drift: 25 },
  { left: 27, size: 5, dur: 12, delay: -4, drift: -15 },
  { left: 35, size: 9, dur: 18, delay: -9, drift: 35 },
  { left: 43, size: 6, dur: 13, delay: -1, drift: -25 },
  { left: 51, size: 11, dur: 17, delay: -13, drift: 20 },
  { left: 59, size: 5, dur: 10, delay: -6, drift: -18 },
  { left: 66, size: 8, dur: 15, delay: -3, drift: 28 },
  { left: 73, size: 6, dur: 12, delay: -10, drift: -22 },
  { left: 80, size: 10, dur: 19, delay: -8, drift: 32 },
  { left: 87, size: 5, dur: 11, delay: -5, drift: -16 },
  { left: 94, size: 7, dur: 14, delay: -12, drift: 24 },
  { left: 15, size: 4, dur: 9, delay: -3, drift: 12 },
  { left: 47, size: 4, dur: 10, delay: -8, drift: -12 },
  { left: 77, size: 4, dur: 9, delay: -1, drift: 14 },
]

export function ChristmasSnow() {
  const on = useChristmasSeason()
  if (!on) return null
  return (
    <div className="xmas-snow absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 2 }} aria-hidden>
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="xmas-flake"
          style={{
            left: `${f.left}%`,
            fontSize: f.size + 6,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            ['--drift' as string]: `${f.drift}px`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  )
}

/** Gorrito de Santa sobre el logo, solo en diciembre. */
export function SantaHat() {
  const on = useChristmasSeason()
  if (!on) return null
  return (
    <svg
      viewBox="0 0 64 48"
      className="absolute pointer-events-none"
      style={{ width: 30, height: 23, top: -13, left: -9, transform: 'rotate(-22deg)', zIndex: 1 }}
      aria-hidden
    >
      <path d="M8 38 C14 14 34 2 52 8 C46 14 44 24 46 36 Z" fill="#d62828" />
      <rect x="4" y="34" width="46" height="11" rx="5.5" fill="#fff" />
      <circle cx="54" cy="10" r="7" fill="#fff" />
    </svg>
  )
}
