import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { Either, left, right } from '@/core/either'
import { Notification } from '../../enterprise/entities/notification'
import { NotificationsRepository } from '../repositories/notifications-repository'
import { NotAllowedError } from '@/core/errors/not-allowed-error'

export interface ReadNotificationRequest {
  recepientId: string
  notificationId: string
}

export type ReadNotificationResponse = Either<
  InvalidInputError,
  { notification: Notification }
>

export class ReadNotificationUseCase {
  constructor(private notificationsRepository: NotificationsRepository) {}

  async execute({
    recepientId,
    notificationId,
  }: ReadNotificationRequest): Promise<ReadNotificationResponse> {
    const notification =
      await this.notificationsRepository.findById(notificationId)

    if (!notification) {
      return left(new NotAllowedError('notification not found'))
    }

    if (recepientId !== notification.recipientId.toString()) {
      return left(new NotAllowedError('not allowed to read this notification'))
    }

    notification.read()

    await this.notificationsRepository.save(notification)

    return right({ notification })
  }
}
