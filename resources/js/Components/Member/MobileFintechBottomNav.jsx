import { Link } from '@inertiajs/react';

function routeHref(name) {
    try {
        return route(name);
    } catch {
        return '#';
    }
}

function routeActive(name) {
    try {
        return route().current(name);
    } catch {
        return false;
    }
}

const navItems = [
    { routeKey: 'dashboard', label: 'Home' },
    { routeKey: 'investment', label: 'Investment' },
    { routeKey: 'swap', label: 'Trading' },
    { routeKey: 'wallet', label: 'Wallet' },
    { routeKey: 'profile.edit', label: 'Profile' },
];

function NavIcon({ name, active }) {
    const props = {
        fill: 'none',
        viewBox: '0 0 24 24',
        stroke: 'currentColor',
        strokeWidth: active ? 2 : 1.7,
        'aria-hidden': true,
    };

    switch (name) {
        case 'dashboard':
            return (
                <svg {...props}>
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                    />
                </svg>
            );
        case 'investment':
            return (
                <svg {...props}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                </svg>
            );
        case 'swap':
            return (
                <svg {...props}>
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
                    />
                </svg>
            );
        case 'wallet':
            return (
                <svg {...props}>
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
                    />
                </svg>
            );
        case 'profile.edit':
            return (
                <svg {...props}>
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                </svg>
            );
        default:
            return null;
    }
}

export default function MobileFintechBottomNav() {
    return (
        <nav className="rx-bottomnav rx-mobile-bottomnav rx-dark-scope lg:hidden" aria-label="Primary">
            <ul className="rx-bottomnav__list" style={{ '--rx-bottomnav-cols': navItems.length }}>
                {navItems.map((item) => {
                    const active = routeActive(item.routeKey);
                    return (
                        <li key={item.routeKey} className="min-w-0">
                            <Link
                                href={routeHref(item.routeKey)}
                                prefetch
                                className="rx-bottomnav__item"
                                aria-label={item.label}
                                aria-current={active ? 'page' : undefined}
                            >
                                <span className="rx-bottomnav__icon">
                                    <NavIcon name={item.routeKey} active={active} />
                                </span>
                                <span className="rx-bottomnav__label">{item.label}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
