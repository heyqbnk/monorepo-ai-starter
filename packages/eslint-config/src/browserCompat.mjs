// @ts-check
import compat from 'eslint-plugin-compat';
import esX from 'eslint-plugin-es-x';

/**
 * Forbids web APIs missing in the browsers from the consumer's .browserslistrc, and JS APIs newer
 * than ES2023.
 * @param {object} options
 * @param {string[]} options.files - globs of the code that runs in the browser.
 * @returns {import('eslint').Linter.Config[]}
 */
export function browserCompat({ files }) {
  return [
    {
      ...compat.configs['flat/recommended'],
      // Vite only lowers syntax and polyfills nothing, so APIs missing in the .browserslistrc
      // targets are caught here. This rule checks web APIs (its JS API data is outdated, es-x
      // covers that). A polyfilled API goes to `settings.polyfills`.
      files,
      name: 'repo/browser-compat/web-apis',
    },
    {
      ...esX.configs['flat/restrict-to-es2023'],
      // es-x doesn't read .browserslistrc. ES2023 is the newest edition fully supported by
      // Safari 16.4, the oldest target of our apps. To use a newer API, add its polyfill and turn
      // off its rule in the app's config.
      files,
      name: 'repo/browser-compat/es-apis',
    },
  ];
}
