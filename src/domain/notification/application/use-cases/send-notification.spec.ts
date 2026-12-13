import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { InMemoryNotificationsRepository } from '@/test/repositories/in-memory-notifications-repository'
import { SendNotificationUseCase } from './send-notification'

let notifications: InMemoryNotificationsRepository
let sut: SendNotificationUseCase

describe('SendNotificationUseCase', () => {
  beforeEach(() => {
    notifications = new InMemoryNotificationsRepository()
    sut = new SendNotificationUseCase(notifications)
  })

  it('sends a notification', async () => {
    const result = await sut.execute({
      recipientId: 'recipient-1',
      title: 'New notification',
      content: 'Notification content',
    })

    expect(result.isRight()).toBe(true)
    expect(notifications.items).toHaveLength(1)
    expect(notifications.items[0]?.recipientId.toString()).toBe('recipient-1')
    expect(notifications.items[0]?.title).toBe('New notification')
    expect(result.value).toEqual({ notification: notifications.items[0] })
  })

  it.each(['title', 'content'] as const)(
    'rejects a blank %s',
    async (field) => {
      const result = await sut.execute({
        recipientId: 'recipient-1',
        title: 'Title',
        content: 'Content',
        [field]: '   ',
      })

      expect(result.isLeft()).toBe(true)
      expect(result.value).toBeInstanceOf(InvalidInputError)
      expect(notifications.items).toHaveLength(0)
    },
  )
})
