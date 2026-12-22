import { readFileSync } from 'fs';
import { join } from 'path';

import { VERSION } from './index';

describe('index', () => {
    it('should export the version in package.json', () => {
        const packageVersion = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8')).version;
        expect(VERSION).toBe(packageVersion);
    });
});
