// Vite automatically transforms JSX in .jsx files; this small config avoids
// an extra config bundling step, which can fail in restricted environments.
export default {
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:5000'
    }
  },
  esbuild: { jsx: 'automatic' }
};
