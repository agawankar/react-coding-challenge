import TestCases from '../../components/TestCases'
import { EventEmitter } from './solution'

const record = (play) => {
  const calls = []
  play(new EventEmitter(), (name) => (value) => calls.push(`${name}:${value}`))
  return calls
}

const cases = [
  {
    name: 'Every listener hears the event, in order',
    run: () =>
      record((emitter, log) => {
        emitter.on('order', log('email'))
        emitter.on('order', log('stock'))
        emitter.emit('order', 42)
      }),
    expected: ['email:42', 'stock:42'],
  },
  {
    name: 'on returns a way to stop listening',
    run: () =>
      record((emitter, log) => {
        const stop = emitter.on('order', log('email'))
        emitter.emit('order', 1)
        stop()
        emitter.emit('order', 2)
      }),
    expected: ['email:1'],
  },
  {
    name: 'once runs one time, without skipping the next listener',
    run: () =>
      record((emitter, log) => {
        emitter.once('order', log('first'))
        emitter.on('order', log('always'))
        emitter.emit('order', 1)
        emitter.emit('order', 2)
      }),
    expected: ['first:1', 'always:1', 'always:2'],
  },
  { name: 'emit says whether anyone listened', run: () => new EventEmitter().emit('nothing'), expected: false },
]

const EventEmitterChallenge = () => <TestCases cases={cases} />

export default EventEmitterChallenge
