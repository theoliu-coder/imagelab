export default {
  '*.{js,mjs,cjs,ts,mts,cts,tsx,vue}': [
    'eslint --fix --no-warn-ignored',
    'prettier --write',
  ],
  '*.{json,jsonc,md,mdx,css,scss,less,html,yaml,yml}': 'prettier --write',
}
