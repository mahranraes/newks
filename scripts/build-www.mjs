// Menyalin berkas aplikasi ke folder www/ (dipakai Capacitor untuk membuat APK).
import { rmSync, mkdirSync, cpSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'assets']) cpSync(f, `www/${f}`, { recursive: true });
console.log('www/ siap');
