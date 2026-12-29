// @ts-check

/**
 * Rules for Vue single-file components. The `vue` plugin (eslint-plugin-vue) and the parser must
 * be registered by the consumer. In Nuxt apps `@nuxt/eslint` does that.
 * @returns {import('eslint').Linter.Config[]}
 */
export function vue() {
  return [
    {
      files: ['**/*.vue'],
      name: 'repo/vue',
      rules: {
        // Component styles are CSS modules only: `<style module="cn">`, never `scoped`.
        'vue/enforce-style-attribute': ['error', { allow: ['module'] }],
        // Not needed with SFC + TypeScript: optional props (`variant?: string`) need no defaults.
        'vue/require-default-prop': 'off',
      },
    },
  ];
}
