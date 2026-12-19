import TestCases from '../../components/TestCases'
import { findStations } from './solution'

const routes = [
  ['gate', 'sort'],
  ['dock', 'sort'],
  ['sort', 'weigh'],
  ['repack', 'weigh'],
  ['weigh', 'truck'],
  ['truck', 'truck'],
]

const cases = [
  { name: 'Busy and next to a scanner', run: () => findStations(routes, ['weigh']), expected: ['sort'] },
  { name: 'More than one match', run: () => findStations(routes, ['weigh', 'truck']), expected: ['sort', 'weigh'] },
  {
    name: 'Sending to itself does not count as another station',
    run: () => findStations([['a', 'b'], ['b', 'b']], ['b']),
    expected: [],
  },
  {
    name: 'A station may send to itself if it has the scanner',
    run: () => findStations([['a', 'c'], ['b', 'c'], ['c', 'c']], ['c']),
    expected: ['c'],
  },
  { name: 'No scanners', run: () => findStations(routes, []), expected: [] },
]

const ParcelStations = () => (
  <>
    <p>
      In a parcel centre, every station passes parcels to one next station, and some stations have
      a scanner. Find the stations that get parcels from at least two other stations and pass them
      straight to one with a scanner.
    </p>
    <TestCases cases={cases} />
  </>
)

export default ParcelStations
