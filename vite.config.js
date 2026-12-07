import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        copyPublicDir: false,
        outDir: 'dist',
    },
    server: {
        host: '127.0.0.1',
    },
    preview: {
        host: '127.0.0.1',
    },
    publicDir: 'public',
});
