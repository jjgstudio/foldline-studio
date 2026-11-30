import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' lets the build work at a GitHub Pages project URL or a custom domain.
export default defineConfig({ base: './', plugins: [react()] })
