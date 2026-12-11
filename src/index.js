import { readFileSync } from 'node:fs'
import path from 'node:path'
import parse from './parsers.js'

const getFormat = (filepath) => path.extname(filepath).slice(1).toLowerCase()

const genDiff = (filepath1, filepath2) => {
  const absolutePath1 = path.resolve(filepath1)
  const absolutePath2 = path.resolve(filepath2)

  const data1 = parse(readFileSync(absolutePath1, 'utf-8'), getFormat(absolutePath1))
  const data2 = parse(readFileSync(absolutePath2, 'utf-8'), getFormat(absolutePath2))

  return JSON.stringify([data1, data2], null, 2)
}

export default genDiff
