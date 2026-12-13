import { WatchedList } from './watched-list'

class NumberWatchedList extends WatchedList<number> {
  compareItems(a: number, b: number) {
    return a === b
  }
}

describe('WatchedList', () => {
  it('creates a list with initial items', () => {
    const list = new NumberWatchedList([1, 2, 3])

    expect(list.currentItems).toHaveLength(3)
    expect(list.getNewItems()).toEqual([])
    expect(list.getRemovedItems()).toEqual([])
  })

  it('tracks added items as new', () => {
    const list = new NumberWatchedList([1, 2, 3])

    list.add(4)

    expect(list.currentItems).toEqual([1, 2, 3, 4])
    expect(list.getNewItems()).toEqual([4])
  })

  it('tracks removed items', () => {
    const list = new NumberWatchedList([1, 2, 3])

    list.remove(2)

    expect(list.currentItems).toEqual([1, 3])
    expect(list.getRemovedItems()).toEqual([2])
  })

  it('does not mark an item as new when re-adding a removed initial item', () => {
    const list = new NumberWatchedList([1, 2, 3])

    list.remove(2)
    list.add(2)

    expect(list.currentItems).toEqual([1, 3, 2])
    expect(list.getNewItems()).toEqual([])
    expect(list.getRemovedItems()).toEqual([])
  })

  it('does not track a removed new item as removed', () => {
    const list = new NumberWatchedList([1, 2, 3])

    list.add(4)
    list.remove(4)

    expect(list.currentItems).toEqual([1, 2, 3])
    expect(list.getNewItems()).toEqual([])
    expect(list.getRemovedItems()).toEqual([])
  })

  it('does not duplicate items added twice', () => {
    const list = new NumberWatchedList([1])

    list.add(2)
    list.add(2)

    expect(list.currentItems).toEqual([1, 2])
    expect(list.getNewItems()).toEqual([2])
  })

  it('updates the list computing new and removed items', () => {
    const list = new NumberWatchedList([1, 2, 3])

    list.update([1, 3, 5])

    expect(list.currentItems).toEqual([1, 3, 5])
    expect(list.getNewItems()).toEqual([5])
    expect(list.getRemovedItems()).toEqual([2])
  })
})
