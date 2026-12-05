import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

function getAppVersionInfo() {
  try {
    const pkgPath = path.resolve(__dirname, 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    const version = pkg.version || '0.0.1';
    const buildDate = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    return { version, buildDate };
  } catch {
    return { version: '0.0.1', buildDate: '' };
  }
}

export default defineConfig(() => {
  const versionInfo = getAppVersionInfo();

  return {
    define: {
      __APP_VERSION__: JSON.stringify(versionInfo.version),
      __APP_BUILD_DATE__: JSON.stringify(versionInfo.buildDate)
    },
    plugins: [
      react(),
      tailwindcss(),
      viteSingleFile()
    ],
    build: {
      outDir: 'dist-singlefile',
      emptyOutDir: true,
      target: 'esnext',
      assetsInlineLimit: 100000000,
      chunkSizeWarningLimit: 100000000,
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          inlineDynamicImports: true
        }
      }
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
