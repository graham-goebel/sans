import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import type { LatLng } from './lib/geo'

/** A set of toggled ids, for chip filters, optionally starting with some on. */
export function useToggleSet<T extends string>(initial: T[] = []) {
  const [selected, setSelected] = useState<T[]>(initial)
  const toggle = (id: T) =>
    setSelected((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]))
  return [selected, toggle, () => setSelected([]), setSelected] as const
}

/**
 * Chip filters that the address can preset: `?filter=baking` opens a section
 * with that chip on, so the sidebar can link straight to a subsection. Other
 * chips (`always`, e.g. from preferences) stay on alongside it. Choosing a new
 * subsection resets the chips; leaving the parameter off leaves them alone.
 */
export function useFilterParam<T extends string>(valid: readonly T[], always: T[] = []) {
  const [params] = useSearchParams()
  const raw = params.get('filter')
  const fromUrl = valid.includes(raw as T) ? [raw as T] : []
  const start = [...new Set([...always, ...fromUrl])]
  const [selected, toggle, clear, set] = useToggleSet<T>(start)
  const alwaysKey = always.join()
  useEffect(() => {
    if (raw === null) return
    const next = [...alwaysKey.split(',').filter(Boolean), raw].filter((f): f is T => valid.includes(f as T))
    set([...new Set(next)])
  }, [raw, alwaysKey, valid, set])
  return [selected, toggle, clear] as const
}

export type NearMeStatus = 'idle' | 'locating' | 'ready' | 'denied' | 'unavailable'

/**
 * The viewer's location, asked for only when they tap "Near me". It stays in
 * this tab: nothing is stored or sent anywhere.
 */
export function useNearMe() {
  const [status, setStatus] = useState<NearMeStatus>('idle')
  const [position, setPosition] = useState<LatLng>()

  const locate = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setStatus('unavailable')
      return
    }
    setStatus('locating')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition({ lat: coords.latitude, lng: coords.longitude })
        setStatus('ready')
      },
      (error) => setStatus(error.code === error.PERMISSION_DENIED ? 'denied' : 'unavailable'),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 5 * 60_000 },
    )
  }, [])

  const clear = useCallback(() => {
    setPosition(undefined)
    setStatus('idle')
  }, [])

  return { status, position, locate, clear }
}
