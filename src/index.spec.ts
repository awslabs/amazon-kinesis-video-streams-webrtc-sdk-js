import { readFileSync } from 'fs';
import { join } from 'path';

import { VERSION } from './index';

describe('index', () => {
    it('should export the version in package.json', () => {
        const packageVersion = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8')).version;
        // If this fails, run `node scripts/sync-version.js`. `npm version <new version> --no-git-tag-version` also runs it.
        expect(VERSION).toBe(packageVersion);
    });
});
