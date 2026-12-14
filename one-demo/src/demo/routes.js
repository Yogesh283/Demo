/** Laravel route names → demo hash paths */
export const ROUTE_PATHS = {
    home: '/',
    login: '/login',
    register: '/register',
    dashboard: '/dashboard',
    'profile.edit': '/profile',
    swap: '/swap',
    'race-token': '/race-token',
    ico: '/ico',
    investment: '/investment',
    leadership: '/leadership',
    'leadership.live-data': '/leadership/live-data',
    rewards: '/rewards',
    'direct-team': '/direct-team',
    team: '/team',
    transactions: '/transactions',
    withdrawal: '/withdrawal',
    wallet: '/wallet',
    deposit: '/deposit',
    about: '/about',
    logout: '/logout',
    exit: '/exit',
    lending: '/lending',
    governance: '/governance',
    'virtual_income': '/virtual-income',
    'self-hold': '/self-hold',
    'admin.login': '/admin/login',
    'platform.index': '/admin',
};

export function pathForRoute(name, params = {}) {
    let base = ROUTE_PATHS[name];
    if (!base) {
        base = `/${String(name).replace(/\./g, '-')}`;
    }
    const q =
        params && typeof params === 'object' && Object.keys(params).length
            ? `?${new URLSearchParams(params).toString()}`
            : '';
    return `${base}${q}`;
}

export function currentRouteName() {
    const raw = (typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '') || '/';
    const pathname = raw.split('?')[0] || '/';
    const entries = Object.entries(ROUTE_PATHS);
    for (const [name, path] of entries) {
        if (path.split('?')[0] === pathname) return name;
    }
    if (pathname.startsWith('/admin/')) return 'platform.admin.section';
    if (pathname === '/admin') return 'platform.index';
    return null;
}

export function setupRouteGlobal() {
    const routeFn = (name, params) => pathForRoute(name, params);
    routeFn.current = (pattern) => {
        const cur = currentRouteName();
        if (!pattern) return cur;
        if (pattern.endsWith('*')) {
            const prefix = pattern.slice(0, -1);
            return cur?.startsWith(prefix) ?? false;
        }
        return cur === pattern;
    };
    window.route = routeFn;
}