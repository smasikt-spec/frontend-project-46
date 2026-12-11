const parsers = {
  json: JSON.parse,
}

const parse = (content, format) => {
  const parser = parsers[format]

  if (!parser) {
    throw new Error(`Unknown format: ${format}`)
  }

  return parser(content)
}

export default parse
