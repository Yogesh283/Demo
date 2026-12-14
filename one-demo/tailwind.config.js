import forms from '@tailwindcss/forms';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        path.join(dir, 'index.html'),
        path.join(dir, 'src/**/*.{js,jsx}'),
        path.join(dir, '../resources/js/**/*.{js,jsx}'),
        path.join(dir, '../resources/views/**/*.blade.php'),
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
            },
            colors: {
                demo: {
                    bg: '#06060f',
                    surface: '#0c0c1a',
                    card: '#12122a',
                    line: 'rgba(255,255,255,0.08)',
                    primary: '#7c3aed',
                    accent: '#22d3ee',
                    mint: '#34d399',
                    ink: '#f8fafc',
                    muted: '#94a3b8',
                },
            },
            boxShadow: {
                glow: '0 0 40px rgba(124, 58, 237, 0.35)',
                'glow-cyan': '0 0 32px rgba(34, 211, 238, 0.25)',
            },
            backgroundImage: {
                'demo-hero': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,58,237,0.35), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, rgba(34,211,238,0.15), transparent)',
            },
        },
    },
    plugins: [forms],
};