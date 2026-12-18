import TestCases from '../../components/TestCases'
import { apply, bind, call } from './solution'

function greet(greeting, mark) {
  return `${greeting}, ${this.name}${mark}`
}

function Point(x, y) {
  this.x = x
  this.y = y
}

const user = { name: 'Ravi' }

const cases = [
  { name: 'call takes separate arguments', run: () => call(greet, user, 'Hello', '!'), expected: 'Hello, Ravi!' },
  { name: 'apply takes a list', run: () => apply(greet, user, ['Hi', '.']), expected: 'Hi, Ravi.' },
  { name: 'bind remembers early arguments', run: () => bind(greet, user, 'Hey')('?'), expected: 'Hey, Ravi?' },
  { name: 'A bound function works with new', run: () => new (bind(Point, user, 1))(2), expected: { x: 1, y: 2 } },
  { name: 'The object is left unchanged', run: () => Reflect.ownKeys(user).length, expected: 1 },
]

const CallApplyBind = () => <TestCases cases={cases} />

export default CallApplyBind
