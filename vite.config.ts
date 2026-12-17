import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function shortFileHash(filePath: string, fallback: string): string {
  if (!fs.existsSync(filePath)) {
    return fallback;
  }
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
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
        },
      },
      // Menjamin setiap build/republish menghasilkan SW_VERSION baru dan hash ?v= otomatis
      // pada manifest serta ikon PWA agar WebAPK/browser langsung memperbarui aset.
      {
        name: 'pwa-build-versioning',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          const icon192Hash = shortFileHash(path.resolve(distDir, 'icons/icon-192x192.png'), '20261213');
          const icon512Hash = shortFileHash(path.resolve(distDir, 'icons/icon-512x512.png'), '20261213');
          const iconMaskHash = shortFileHash(path.resolve(distDir, 'icons/icon-maskable-512x512.png'), '20261213');
          const appleIconHash = shortFileHash(path.resolve(distDir, 'apple-touch-icon.png'), '20261213');
          const faviconHash = shortFileHash(path.resolve(distDir, 'favicon.ico'), '20261213');

          const distManifestPath = path.resolve(distDir, 'manifest.json');
          if (fs.existsSync(distManifestPath)) {
            try {
              const parsed = JSON.parse(fs.readFileSync(distManifestPath, 'utf8'));
              if (Array.isArray(parsed.icons)) {
                parsed.icons = parsed.icons.map((icon: {src: string; [k: string]: unknown}) => {
                  const baseSrc = String(icon.src || '').split('?')[0];
                  let hash = icon512Hash;
                  if (baseSrc.includes('icon-192x192')) hash = icon192Hash;
                  else if (baseSrc.includes('icon-maskable-512x512')) hash = iconMaskHash;
                  return {...icon, src: `${baseSrc}?v=${hash}`};
                });
              }
              fs.writeFileSync(distManifestPath, JSON.stringify(parsed, null, 2) + '\n', 'utf8');
            } catch {
              // Pertahankan manifest apa adanya bila parsing gagal
            }
          }

          const manifestHash = shortFileHash(distManifestPath, '20261213');
          const distIndexPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distIndexPath)) {
            let html = fs.readFileSync(distIndexPath, 'utf8');
            html = html
              .replace(/\/manifest\.json(\?v=[^"']*)?/g, `/manifest.json?v=${manifestHash}`)
              .replace(/\/icons\/icon-192x192\.png(\?v=[^"']*)?/g, `/icons/icon-192x192.png?v=${icon192Hash}`)
              .replace(/\/favicon\.ico(\?v=[^"']*)?/g, `/favicon.ico?v=${faviconHash}`)
              .replace(/\/apple-touch-icon\.png(\?v=[^"']*)?/g, `/apple-touch-icon.png?v=${appleIconHash}`);
            fs.writeFileSync(distIndexPath, html, 'utf8');
          }

          const distSwPath = path.resolve(distDir, 'sw.js');
          if (fs.existsSync(distSwPath)) {
            const buildStamp = `b${Date.now()}-${manifestHash}`;
            const swSource = fs.readFileSync(distSwPath, 'utf8');
            const stampedSw = swSource.replace(
              /const SW_VERSION = '[^']+';/,
              `const SW_VERSION = '${buildStamp}';`
            );
            fs.writeFileSync(distSwPath, stampedSw, 'utf8');
          }
        },
      },
      {
        name: 'pdfjs-static-assets',
        configureServer(server) {
          const baseDir = path.resolve(__dirname, 'node_modules/pdfjs-dist');
          const allowedFolders = ['wasm', 'cmaps', 'standard_fonts'];
          server.middlewares.use('/pdfjs', (req, res, next) => {
            const cleanUrl = (req.url || '').split('?')[0].replace(/^\/+/, '');
            const folder = cleanUrl.split('/')[0];
            if (!allowedFolders.includes(folder)) {
              next();
              return;
            }
            const resolved = path.resolve(baseDir, cleanUrl);
            const allowedRoot = path.resolve(baseDir, folder);
            if (
              !resolved.startsWith(allowedRoot) ||
              !fs.existsSync(resolved) ||
              fs.statSync(resolved).isDirectory()
            ) {
              next();
              return;
            }
            const ext = path.extname(resolved).toLowerCase();
            const mimeTypes: Record<string, string> = {
              '.wasm': 'application/wasm',
              '.js': 'application/javascript; charset=utf-8',
              '.mjs': 'application/javascript; charset=utf-8',
              '.bcmap': 'application/octet-stream',
              '.pfb': 'application/octet-stream',
              '.ttf': 'font/ttf',
            };
            res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
            res.setHeader('Cache-Control', 'public, max-age=86400');
            fs.createReadStream(resolved).pipe(res);
          });
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const baseDir = path.resolve(__dirname, 'node_modules/pdfjs-dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          for (const folder of ['wasm', 'cmaps', 'standard_fonts']) {
            const srcFolder = path.resolve(baseDir, folder);
            const destFolder = path.resolve(distDir, 'pdfjs', folder);
            if (fs.existsSync(srcFolder)) {
              fs.cpSync(srcFolder, destFolder, {recursive: true, force: true});
            }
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
