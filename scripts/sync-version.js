/*
 * Copies the version in package.json into the VERSION constant in src/index.ts.
 *
 * npm runs this from the "version" script in package.json during `npm version`,
 * after it writes the new version to package.json and package-lock.json. The
 * "version" script then stages all three files. To bump the version:
 *
 *     npm version 2.10.0 --no-git-tag-version
 *     git commit -m "chore: Bump version to 2.10.0"
 *
 * npm skips this script when its ignore-scripts setting is true, and then
 * nothing is staged. Add --ignore-scripts=false to the npm version command.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const indexPath = path.join(root, 'src', 'index.ts');
const versionLine = /^export const VERSION = '[^']*' as string;$/m;

const source = fs.readFileSync(indexPath, 'utf8');
if (!versionLine.test(source)) {
    console.error(`No "export const VERSION = '...' as string;" line in ${indexPath}`);
    process.exit(1);
}
fs.writeFileSync(
    indexPath,
    source.replace(versionLine, () => `export const VERSION = '${version}' as string;`),
);
console.log(`src/index.ts: VERSION = '${version}'`);
