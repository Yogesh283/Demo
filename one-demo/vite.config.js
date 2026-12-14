import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const demoShim = (file) => path.resolve(__dirname, 'src/shim', file);

// Fix: specific @/… shims MUST be listed before the bare `@` → resources/js alias.
export default defineConfig({
    base: './',
    root: __dirname,
    css: {
        postcss: path.join(__dirname, 'postcss.config.js'),
    },
    resolve: {
        alias: [
            { find: '@/lib/brandAssets', replacement: demoShim('brandAssets.js') },
            { find: '@/Components/BrandMark', replacement: demoShim('BrandMark.jsx') },
            { find: '@/Components/Auth/AuthPremiumShell', replacement: demoShim('AuthPremiumShell.jsx') },
            { find: '@/Layouts/GuestLayout', replacement: demoShim('GuestLayout.jsx') },
            { find: '@/Components/Member/MobilePremiumHeader', replacement: demoShim('MobilePremiumHeader.jsx') },
            { find: '@inertiajs/react', replacement: path.resolve(__dirname, 'src/shim/inertia-react.jsx') },
            { find: '@demo', replacement: path.resolve(__dirname, 'src') },
            { find: '@', replacement: path.resolve(repoRoot, 'resources/js') },
        ],
    },
    plugins: [react()],
    build: {
        outDir: path.resolve(repoRoot, 'public/one-demo'),
        emptyOutDir: true,
    },
    server: {
        port: 5174,
        strictPort: true,
    },
});