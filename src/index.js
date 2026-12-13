import { readFileSync } from 'node:fs'
import path from 'node:path'
import buildDiff from './buildDiff.js'
import format from './formatters/index.js'
import parse from './parsers.js'

const getFormat = (filepath) => path.extname(filepath).slice(1).toLowerCase()

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const absolutePath1 = path.resolve(filepath1)
  const absolutePath2 = path.resolve(filepath2)

  const firstData = parse(readFileSync(absolutePath1, 'utf-8'), getFormat(absolutePath1))
  const secondData = parse(readFileSync(absolutePath2, 'utf-8'), getFormat(absolutePath2))

  return format(buildDiff(firstData, secondData), formatName)
}

export default genDiff
