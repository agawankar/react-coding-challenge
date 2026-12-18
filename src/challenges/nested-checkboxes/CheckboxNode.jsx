import { getLeafIds } from './data'

const CheckboxNode = ({ node, checkedIds, onToggle }) => {
  const leafIds = getLeafIds(node)
  const checkedCount = leafIds.filter((id) => checkedIds.includes(id)).length
  const allChecked = checkedCount === leafIds.length
  const someChecked = checkedCount > 0 && !allChecked

  return (
    <div style={styles.node}>
      <label>
        <input
          type="checkbox"
          checked={allChecked}
          // indeterminate can only be set from JavaScript
          ref={(el) => {
            if (el) el.indeterminate = someChecked
          }}
          onChange={() => onToggle(node, !allChecked)}
        />{' '}
        {node.label}
      </label>
      {node.children?.map((child) => (
        <CheckboxNode key={child.id} node={child} checkedIds={checkedIds} onToggle={onToggle} />
      ))}
    </div>
  )
}

const styles = {
  node: { padding: '4px 0 4px 24px' },
}

export default CheckboxNode
