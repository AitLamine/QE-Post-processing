import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'

const config = [
  { ignores: ['.next/**', 'node_modules/**', '.vercel/**'] },
  ...nextCoreWebVitals,
  {
    rules: {
      // Style-only rules that the existing, working code does not follow.
      'react/no-unescaped-entities': 'off',
      '@next/next/no-assign-module-variable': 'off', // "module" means a page of this app here
      'react-hooks/set-state-in-effect': 'off', // the sample-data trigger and saved theme/language
    },
  },
]

export default config
