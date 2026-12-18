export class EventEmitter {
  #listeners = new Map()

  on(event, listener) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, [])
    this.#listeners.get(event).push(listener)
    return () => this.off(event, listener)
  }

  once(event, listener) {
    const stop = this.on(event, (...args) => {
      stop()
      listener(...args)
    })
    return stop
  }

  off(event, listener) {
    const listeners = this.#listeners.get(event) ?? []
    const index = listeners.indexOf(listener)
    if (index !== -1) listeners.splice(index, 1)
  }

  emit(event, ...args) {
    // A copy, because a listener may remove itself during the loop
    const listeners = [...(this.#listeners.get(event) ?? [])]
    listeners.forEach((listener) => listener(...args))
    return listeners.length > 0
  }
}
