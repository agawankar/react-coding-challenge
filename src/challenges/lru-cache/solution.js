// A Map remembers the order in which keys were added. Adding a key again on
// every use keeps the least recently used one at the front.
export class LruCache {
  #items = new Map()

  constructor(capacity) {
    this.capacity = capacity
  }

  get(key) {
    if (!this.#items.has(key)) return undefined
    const value = this.#items.get(key)
    this.#items.delete(key)
    this.#items.set(key, value)
    return value
  }

  set(key, value) {
    this.#items.delete(key)
    this.#items.set(key, value)
    if (this.#items.size > this.capacity) {
      this.#items.delete(this.#items.keys().next().value)
    }
  }

  keys() {
    return [...this.#items.keys()]
  }
}
