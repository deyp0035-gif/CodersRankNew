import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

interface RouterContextValue {
  path: string;
  navigate: (to: string, options?: { scrollToId?: string }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

function normalizePath(raw: string): string {
  const withoutOrigin = raw.replace(/^https?:\/\/[^/]+/, '');
  const [pathname] = withoutOrigin.split('#');
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { scrollToId?: string }) => {
    const [rawPath, hashPart] = to.split('#');
    const nextPath = normalizePath(rawPath || '/');
    const targetHash = options?.scrollToId || hashPart;

    if (normalizePath(window.location.pathname) !== nextPath) {
      window.history.pushState({}, '', targetHash ? `${nextPath}#${targetHash}` : nextPath);
      setPath(nextPath);
    }

    if (targetHash) {
      setTimeout(() => {
        const el = document.getElementById(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  scrollToId?: string;
}

export function Link({ to, scrollToId, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank' ||
      to.startsWith('http') ||
      to.startsWith('mailto:') ||
      to.startsWith('tel:')
    ) {
      if (onClick) onClick(e);
      return;
    }
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to, { scrollToId });
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
