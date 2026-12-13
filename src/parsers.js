import { load } from 'js-yaml'

const parsers = {
  json: JSON.parse,
  yaml: load,
  yml: load,
}

const parse = (content, format) => {
  const parser = parsers[format]

  if (!parser) {
    throw new Error(`Unknown format: ${format}`)
  }

  return parser(content)
}

export default parse
