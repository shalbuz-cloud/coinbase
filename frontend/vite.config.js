import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
    server: {
        host: true,
        watch: {
            usePolling: true,
            interval: 1000, // проверять каждую секунду
        },
        proxy: {
            '/api': {
                target: 'http://localhost:8000', // backend
                changeOrigin: true,
                rewrite: path => path.replace(/^\/api/, ''),
            },
        },
    },
    plugins: [react(), tailwindcss(),],
})