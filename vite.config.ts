import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function getAppVersionInfo() {
  try {
    const pkgPath = path.resolve(__dirname, 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    const version = pkg.version || '0.0.1';
    const now = new Date();
    const buildDate = now.toLocaleDateString('pt-BR', {timeZone: 'America/Sao_Paulo'});
    return {version, buildDate, builtAt: now.toISOString()};
  } catch {
    return {version: '0.0.1', buildDate: '', builtAt: new Date().toISOString()};
  }
}

export default defineConfig(() => {
  const versionInfo = getAppVersionInfo();

  return {
    define: {
      __APP_VERSION__: JSON.stringify(versionInfo.version),
      __APP_BUILD_DATE__: JSON.stringify(versionInfo.buildDate),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and writes dist/version.json on production build.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(
              path.resolve(distDir, 'version.json'),
              JSON.stringify(versionInfo, null, 2) + '\n',
              'utf8'
            );
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
