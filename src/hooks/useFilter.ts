import { useSearchParams } from 'react-router'

/** Keeps a filter in the URL so a filtered view can be shared. Unknown values are ignored. */
export function useFilter(key: string, options: string[]) {
  const [params, setParams] = useSearchParams()
  const value = params.get(key)
  const selected = value !== null && options.includes(value) ? value : null
  const select = (option: string | null) =>
    setParams(option === null ? {} : { [key]: option }, { replace: true, preventScrollReset: true, viewTransition: true })
  return [selected, select] as const
}
