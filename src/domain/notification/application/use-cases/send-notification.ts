import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { isBlank } from '@/core/helpers/is-blank'
import { Either, left, right } from '@/core/either'
import { Notification } from '../../enterprise/entities/notification'
import { NotificationsRepository } from '../repositories/notifications-repository'

export interface SendNotificationRequest {
  recipientId: string
  title: string
  content: string
}

export type SendNotificationResponse = Either<
  InvalidInputError,
  { notification: Notification }
>

export class SendNotificationUseCase {
  constructor(private notificationsRepository: NotificationsRepository) {}

  async execute({
    recipientId,
    title,
    content,
  }: SendNotificationRequest): Promise<SendNotificationResponse> {
    if (isBlank(title)) {
      return left(new InvalidInputError('title'))
    }

    if (isBlank(content)) {
      return left(new InvalidInputError('content'))
    }

    const notification = Notification.create({
      recipientId: new UniqueEntityId(recipientId),
      title,
      content,
    })

    await this.notificationsRepository.create(notification)

    return right({ notification })
  }
}
