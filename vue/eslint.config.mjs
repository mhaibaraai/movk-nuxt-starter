import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,
  ignores: ['auto-imports.d.ts', 'components.d.ts', 'dist'],
})
