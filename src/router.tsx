import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { getRouteByPath, normalizePathname } from './routes';
import { trackPageView } from './utils/analytics';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

function parseTarget(to: string): { pathname: string; hash: string } {
  const hashIndex = to.indexOf('#');
  const rawPath = hashIndex >= 0 ? to.slice(0, hashIndex) : to;
  const hash = hashIndex >= 0 ? to.slice(hashIndex) : '';
  return {
    pathname: rawPath ? normalizePathname(rawPath) : '/',
    hash,
  };
}

function isExternalHref(href: string): boolean {
  return (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:')
  );
}

function scrollToHashOrTop(hash: string) {
  if (typeof window === 'undefined') return;

  if (hash && hash.length > 1) {
    const id = decodeURIComponent(hash.slice(1));
    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return true;
      }
      return false;
    };

    if (!scrollToTarget()) {
      window.requestAnimationFrame(() => {
        if (!scrollToTarget()) {
          window.setTimeout(scrollToTarget, 80);
        }
      });
    }
    return;
  }

  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}

interface RouterProviderProps {
  initialPath?: string;
  children: ReactNode;
}

export function RouterProvider({ initialPath, children }: RouterProviderProps) {
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath !== undefined) {
      return normalizePathname(initialPath);
    }
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname);
    }
    return '/';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      if (window.location.hash) {
        scrollToHashOrTop(window.location.hash);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const isFirstRender = useRef(true);

  // Keep document.title, meta description, canonical, og:url, and Yandex.Metrika hits in sync during client-side navigation
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const route = getRouteByPath(pathname) ?? getRouteByPath('/');
    if (route) {
      document.title = route.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        descEl.setAttribute('content', route.description);
      }
      let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', route.canonical);

      const ogUrlEl = document.querySelector('meta[property="og:url"]');
      if (ogUrlEl) {
        ogUrlEl.setAttribute('content', route.canonical);
      }
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    trackPageView(window.location.href);
  }, [pathname]);

  const navigate = useCallback(
    (to: string) => {
      if (typeof window === 'undefined') return;

      if (to.startsWith('#')) {
        const nextUrl = `${pathname}${to}`;
        window.history.pushState({}, '', nextUrl);
        scrollToHashOrTop(to);
        return;
      }

      const { pathname: nextPath, hash } = parseTarget(to);
      const nextUrl = `${nextPath}${hash}`;
      const samePath = nextPath === pathname;

      if (!samePath || window.location.hash !== hash) {
        window.history.pushState({}, '', nextUrl);
      }

      if (!samePath) {
        setPathname(nextPath);
      }

      // Defer scrolling slightly when switching routes so the new DOM mounts first
      if (samePath) {
        scrollToHashOrTop(hash);
      } else {
        window.requestAnimationFrame(() => {
          scrollToHashOrTop(hash);
        });
      }
    },
    [pathname]
  );

  const value = useMemo(() => ({ pathname, navigate }), [pathname, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function usePathname(): string {
  return useContext(RouterContext).pathname;
}

export function useNavigate(): (to: string) => void {
  return useContext(RouterContext).navigate;
}

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export function Link({ to, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useContext(RouterContext);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (target && target !== '_self') return;
    if (isExternalHref(to)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    e.preventDefault();
    navigate(to);
  };

  return <a href={to} target={target} onClick={handleClick} {...rest} />;
}
