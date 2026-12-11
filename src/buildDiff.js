import { isDeepStrictEqual } from 'node:util'

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)

const buildDiff = (firstData, secondData) => {
  const keys = [...new Set([...Object.keys(firstData), ...Object.keys(secondData)])].sort()

  return keys.map((key) => {
    if (!Object.hasOwn(firstData, key)) {
      return { key, type: 'added', value: secondData[key] }
    }

    if (!Object.hasOwn(secondData, key)) {
      return { key, type: 'removed', value: firstData[key] }
    }

    if (isPlainObject(firstData[key]) && isPlainObject(secondData[key])) {
      return {
        key,
        type: 'nested',
        children: buildDiff(firstData[key], secondData[key]),
      }
    }

    if (isDeepStrictEqual(firstData[key], secondData[key])) {
      return { key, type: 'unchanged', value: firstData[key] }
    }

    return {
      key,
      type: 'changed',
      value1: firstData[key],
      value2: secondData[key],
    }
  })
}

export default buildDiff
