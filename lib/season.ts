'use client'

import { useEffect, useState } from 'react'

/**
 * Temporada navideña: todo diciembre en hora de Chile. Se calcula en el
 * navegador (las páginas pueden venir de caché) y se apaga sola el 1 de enero,
 * sin tener que redesplegar.
 */
export function isChristmasSeason(now: Date = new Date()): boolean {
  const month = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Santiago', month: 'numeric' }).format(now)
  return month === '12'
}

/**
 * false en el primer render (igual que el servidor, sin desajuste de
 * hidratación) y se actualiza con la fecha real del visitante.
 */
export function useChristmasSeason(): boolean {
  const [on, setOn] = useState(false)
  // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza con el reloj real tras hidratar
  useEffect(() => { setOn(isChristmasSeason()) }, [])
  return on
}
