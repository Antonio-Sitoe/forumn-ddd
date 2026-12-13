import { Entity } from '@/core/entities/entities'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'

export interface NotificationProps {
  title: string
  content: string
  createdAt: Date
  readAt?: Date
  recipientId: UniqueEntityId
}

export class Notification extends Entity<NotificationProps> {
  get title() {
    return this.props.title
  }

  get content() {
    return this.props.content
  }

  read() {
    this.props.readAt = new Date()
  }

  get createdAt() {
    return this.props.createdAt
  }

  get readAt() {
    return this.props.readAt
  }

  get recipientId() {
    return this.props.recipientId
  }

  static create(
    props: Omit<NotificationProps, 'createdAt'> & { createdAt?: Date },
    id?: UniqueEntityId,
  ) {
    return new Notification(
      {
        ...props,
        createdAt: props.createdAt ?? new Date(),
      },
      id,
    )
  }
}
