const isObject = (value) => value !== null && typeof value === 'object'

const stringify = (value) => {
  if (isObject(value)) {
    return '[complex value]'
  }

  if (typeof value === 'string') {
    return `'${value}'`
  }

  return String(value)
}

const formatNode = (node, path) => {
  const currentPath = path ? `${path}.${node.key}` : node.key

  switch (node.type) {
    case 'nested':
      return formatNodes(node.children, currentPath)
    case 'added':
      return `Property '${currentPath}' was added with value: ${stringify(node.value)}`
    case 'removed':
      return `Property '${currentPath}' was removed`
    case 'changed':
      return `Property '${currentPath}' was updated. From ${stringify(node.value1)} to ${stringify(node.value2)}`
    case 'unchanged':
      return null
    default:
      throw new Error(`Unknown node type: ${node.type}`)
  }
}

const formatNodes = (nodes, path = '') => nodes
  .map((node) => formatNode(node, path))
  .filter((line) => line !== null)
  .join('\n')

const format = (diff) => formatNodes(diff)

export default format
