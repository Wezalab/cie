import { createContext, useContext, useEffect, useState } from 'react'
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'

const RouterContext = createContext<{ path: string; navigate: (to: string) => void }>({
  path: '/',
  navigate: () => {},
})

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path)

export function Router({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname))

  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (to: string) => {
    if (to !== window.location.pathname) window.history.pushState(null, '', to)
    setPath(normalize(to))
    window.scrollTo(0, 0)
  }

  return <RouterContext value={{ path, navigate }}>{children}</RouterContext>
}

export const useRouter = () => useContext(RouterContext)

/** An internal link that changes page without reloading the site. */
export function Link({ to, ...props }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { path, navigate } = useRouter()

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    props.onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }

  return <a {...props} href={to} aria-current={path === to ? 'page' : undefined} onClick={onClick} />
}
