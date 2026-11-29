import { createContext, useCallback, useContext, useEffect, useState, type MouseEvent } from 'react'
import { useSmoothScroll } from '@/components/motion/smooth-scroll'
import { fromUrl, toUrl } from '@/lib/base'

/** Tiny client-side router: two pages don't need a routing library. */
type RouterValue = { path: string; navigate: (to: string) => void }
const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} })

const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p).toLowerCase()

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState(() => normalize(fromUrl(window.location.pathname)))
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    const onPop = () => setPath(normalize(fromUrl(window.location.pathname)))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback(
    (to: string) => {
      const next = normalize(to)
      if (next === path) {
        scrollTo(0)
        return
      }
      window.history.pushState({}, '', toUrl(next))
      setPath(next)
      scrollTo(0, { immediate: true })
    },
    [path, scrollTo],
  )

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

/** Props to spread on an anchor (or beUI ButtonLink) for in-app navigation. */
export function useLinkProps(to: string): { href: string; onClick: (e: MouseEvent<HTMLAnchorElement>) => void } {
  const { navigate } = useRouter()
  return {
    href: toUrl(to),
    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      e.preventDefault()
      navigate(to)
    },
  }
}
