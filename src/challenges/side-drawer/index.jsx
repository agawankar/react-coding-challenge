import { useState } from 'react'
import Drawer from './Drawer'

const SideDrawerDemo = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>Open settings</button>
      <Drawer title="Settings" isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <label>
          <input type="checkbox" defaultChecked /> Email me updates
        </label>
      </Drawer>
    </>
  )
}

export default SideDrawerDemo
