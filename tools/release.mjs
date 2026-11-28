import fs from 'node:fs/promises';
import crypto from 'node:crypto';
const files=['index.html','app.css','app.mjs','storage.mjs','catalogue.json','legacy-catalogue.json','manifest.webmanifest','icon-192.png','icon-512.png','illustration.svg'];
const hash=crypto.createHash('sha256');for(const f of files)hash.update(await fs.readFile(f));
const release=hash.digest('hex').slice(0,16);let sw=await fs.readFile('sw.js','utf8');sw=sw.replace(/const RELEASE='[^']+';/,`const RELEASE='${release}';`);await fs.writeFile('sw.js',sw);console.log('Version du cache : '+release);
