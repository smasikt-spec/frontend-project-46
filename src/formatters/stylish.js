const getIndent = (depth) => ' '.repeat(depth * 4 - 2)
const getBracketIndent = (depth) => ' '.repeat((depth - 1) * 4)

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)

const stringify = (value, depth) => {
  if (!isObject(value)) {
    return `${value}`
  }

  const indent = getIndent(depth)
  const bracketIndent = getBracketIndent(depth)
  const lines = Object.entries(value).map(
    ([key, nestedValue]) => `${indent}  ${key}: ${stringify(nestedValue, depth + 1)}`,
  )

  return `{\n${lines.join('\n')}\n${bracketIndent}}`
}

const formatNodes = (nodes, depth) => {
  const lines = nodes.map((node) => {
    const indent = getIndent(depth)

    switch (node.type) {
      case 'nested':
        return `${indent}  ${node.key}: ${formatNodes(node.children, depth + 1)}`
      case 'added':
        return `${indent}+ ${node.key}: ${stringify(node.value, depth + 1)}`
      case 'removed':
        return `${indent}- ${node.key}: ${stringify(node.value, depth + 1)}`
      case 'unchanged':
        return `${indent}  ${node.key}: ${stringify(node.value, depth + 1)}`
      case 'changed':
        return [
          `${indent}- ${node.key}: ${stringify(node.value1, depth + 1)}`,
          `${indent}+ ${node.key}: ${stringify(node.value2, depth + 1)}`,
        ].join('\n')
      default:
        throw new Error(`Unknown node type: ${node.type}`)
    }
  })

  return `{\n${lines.join('\n')}\n${getBracketIndent(depth)}}`
}

const format = (diff) => formatNodes(diff, 1)

export default format
