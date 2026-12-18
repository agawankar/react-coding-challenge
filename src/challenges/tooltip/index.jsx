import Tooltip from './Tooltip'

const TooltipDemo = () => (
  <div style={styles.row}>
    <Tooltip text="Copies the link to your clipboard" position="top">
      <button type="button">Copy link</button>
    </Tooltip>
    <Tooltip text="Only you can see drafts" position="bottom">
      <button type="button">Save draft</button>
    </Tooltip>
  </div>
)

const styles = {
  row: { display: 'flex', justifyContent: 'center', gap: 48, padding: '70px 0' },
}

export default TooltipDemo
