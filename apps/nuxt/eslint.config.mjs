// @ts-check
import { base, browserCompat, vue } from '@repo/eslint-config';

import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt(
  vue(),
  browserCompat({
    // Code that runs in the browser.
    files: ['app/**/*.{ts,vue}', 'layers/*/app/**/*.{ts,vue}'],
  }),
  base(),
);
