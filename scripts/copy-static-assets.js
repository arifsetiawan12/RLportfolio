import { cpSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const publicDirectory = resolve('public');
const outputDirectory = resolve('dist');

for (const directory of ['files', 'images']) {
    cpSync(resolve(publicDirectory, directory), resolve(outputDirectory, directory), {
        recursive: true,
    });
}

for (const file of ['favicon.ico', 'robots.txt']) {
    copyFileSync(resolve(publicDirectory, file), resolve(outputDirectory, file));
}
