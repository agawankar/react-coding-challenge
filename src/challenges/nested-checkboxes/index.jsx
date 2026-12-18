import { useState } from 'react'
import CheckboxNode from './CheckboxNode'
import { getLeafIds, permissions } from './data'

const NestedCheckboxes = () => {
  // Only leaves are stored. The state of every parent follows from them.
  const [checkedIds, setCheckedIds] = useState(['posts-read'])

  const handleToggle = (node, checked) => {
    const ids = getLeafIds(node)
    setCheckedIds((prev) => {
      const others = prev.filter((id) => !ids.includes(id))
      return checked ? [...others, ...ids] : others
    })
  }

  return permissions.map((node) => (
    <CheckboxNode key={node.id} node={node} checkedIds={checkedIds} onToggle={handleToggle} />
  ))
}

export default NestedCheckboxes
