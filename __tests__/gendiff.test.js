import { readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from 'vitest'
import genDiff from '../src/index.js'

const getFixturePath = (filename) => path.join(import.meta.dirname, '__fixtures__', filename)

const readFixture = (filename) => readFileSync(getFixturePath(filename), 'utf-8')
  .replace(/\r\n/g, '\n')
  .trimEnd()

const inputCases = [
  { name: 'flat JSON', file1: 'file1.json', file2: 'file2.json', expected: 'flat' },
  { name: 'flat YAML (.yaml)', file1: 'file1.yaml', file2: 'file2.yaml', expected: 'flat' },
  { name: 'flat YAML (.yml)', file1: 'file1.yml', file2: 'file2.yml', expected: 'flat' },
  { name: 'mixed JSON and YAML', file1: 'file1.json', file2: 'file2.yaml', expected: 'flat' },
  { name: 'recursive JSON', file1: 'file1Recursive.json', file2: 'file2Recursive.json', expected: 'recursive' },
  { name: 'recursive YAML', file1: 'file1Recursive.yaml', file2: 'file2Recursive.yaml', expected: 'recursive' },
]

const textExpectedFiles = {
  stylish: {
    flat: 'expected_stylish.txt',
    recursive: 'expected_recursive_stylish.txt',
  },
  plain: {
    flat: 'expected_plain.txt',
    recursive: 'expected_recursive_plain.txt',
  },
}

const jsonExpectedFiles = {
  flat: 'expected_json.json',
  recursive: 'expected_recursive_json.json',
}

test.each(inputCases)('$name: stylish format by default', ({ file1, file2, expected }) => {
  const result = genDiff(getFixturePath(file1), getFixturePath(file2))

  expect(result).toBe(readFixture(textExpectedFiles.stylish[expected]))
})

test.each(inputCases)('$name: plain format', ({ file1, file2, expected }) => {
  const result = genDiff(getFixturePath(file1), getFixturePath(file2), 'plain')

  expect(result).toBe(readFixture(textExpectedFiles.plain[expected]))
})

test.each(inputCases)('$name: json format', ({ file1, file2, expected }) => {
  const result = genDiff(getFixturePath(file1), getFixturePath(file2), 'json')
  const parsed = JSON.parse(result)

  expect(Array.isArray(parsed)).toBe(true)
  expect(parsed).toEqual(JSON.parse(readFixture(jsonExpectedFiles[expected])))
})

test('stylish format can be selected explicitly', () => {
  const result = genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'), 'stylish')

  expect(result).toBe(readFixture('expected_stylish.txt'))
})

test('throws on unknown output format', () => {
  const run = () => genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'), 'unknown')

  expect(run).toThrow('Unknown format: unknown')
})

test('throws on unsupported input format', () => {
  const run = () => genDiff(getFixturePath('unsupported.txt'), getFixturePath('file1.json'))

  expect(run).toThrow('Unknown format: txt')
})
