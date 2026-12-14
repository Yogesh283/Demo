import { createContext, useContext, useEffect, useMemo } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { getPageProps } from '@demo/demo/pageProps';

const PageContext = createContext({ props: {}, url: '/' });

export function DemoPageProvider({ routeName, children }) {
    const props = useMemo(() => getPageProps(routeName), [routeName]);
    const url = typeof window !== 'undefined' ? window.location.hash.replace('#', '') || '/' : '/';
    return <PageContext.Provider value={{ props, url }}>{children}</PageContext.Provider>;
}

export function usePage() {
    return useContext(PageContext);
}

function toRouterPath(href) {
    if (!href || href === '#') return '/';
    try {
        const u = href.startsWith('http') ? new URL(href) : new URL(href, 'http://local');
        let path = u.pathname + u.search;
        if (path.startsWith('//')) path = path.slice(1);
        return path || '/';
    } catch {
        return href.startsWith('/') ? href : `/${href}`;
    }
}

export function Link({ href, children, method, as, ...rest }) {
    if (method && method !== 'get') {
        return (
            <button type="button" {...rest} onClick={() => {}}>
                {children}
            </button>
        );
    }
    const to = toRouterPath(href);
    if (as === 'button') {
        return (
            <RouterLink to={to} {...rest}>
                {children}
            </RouterLink>
        );
    }
    return (
        <RouterLink to={to} {...rest}>
            {children}
        </RouterLink>
    );
}

export function Head({ title, children }) {
    useEffect(() => {
        if (title) document.title = title === 'Home' ? 'Demo Network' : `${title} · Demo Network`;
    }, [title]);
    return children ?? null;
}

const router = {
    visit(url) {
        window.location.hash = toRouterPath(url);
    },
    get(url) {
        this.visit(url);
    },
    on() {},
};

export { router };

export function useForm(initial = {}) {
    const data = { ...initial };
    return {
        data,
        setData: () => {},
        post: (url) => router.visit(url),
        processing: false,
        errors: {},
    };
}

export function usePoll() {}

export function createInertiaApp() {
    throw new Error('createInertiaApp is not used in One Demo');
}