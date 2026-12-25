import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// Fonts for the images satori draws at build time. They come from the
// @fontsource packages so a build never needs the network. Satori can't read
// woff2, hence the .woff files.
export async function loadOgFont(family: 'space-grotesk' | 'space-mono', weight: number): Promise<Buffer> {
	return readFile(require.resolve(`@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`));
}
