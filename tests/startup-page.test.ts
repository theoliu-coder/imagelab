import { existsSync, readFileSync } from 'node:fs'
import ts from 'typescript'
import { expect, test } from 'vitest'

test('the configured startup page exists', () => {
  const sourceRoot = new URL('../src/', import.meta.url)
  const pages = readFileSync(new URL('pages.json', sourceRoot), 'utf8')
  // uni-app 的页面配置允许 JSON 注释。
  const { config, error } = ts.parseConfigFileTextToJson('pages.json', pages)

  expect(error).toBeUndefined()
  const startupPage = config.pages?.[0]?.path
  expect(startupPage).toEqual(expect.any(String))
  expect(existsSync(new URL(`${startupPage}.vue`, sourceRoot))).toBe(true)
})
