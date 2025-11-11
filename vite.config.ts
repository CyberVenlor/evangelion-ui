import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		port: 5173,
		proxy: {
		  // 前端发 /api/login 会被代理到 http://localhost:5174/api/login
		  '/api': {
			target: 'http://localhost:5174',
			changeOrigin: true,
			// 如果后端实际不带 /api 前缀，可用：rewrite: (p) => p.replace(/^\/api/, '')
		  }
		}
	  }
});
