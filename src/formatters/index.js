import formatJson from './json.js'
import formatPlain from './plain.js'
import formatStylish from './stylish.js'

const formatters = {
  json: formatJson,
  plain: formatPlain,
  stylish: formatStylish,
}

const format = (diff, formatName) => {
  const formatter = formatters[formatName]

  if (!formatter) {
    throw new Error(`Unknown format: ${formatName}`)
  }

  return formatter(diff)
}

export default format
