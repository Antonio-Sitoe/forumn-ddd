import { Entity } from '@/core/entities/entities'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'

export interface AnswerProps {
  content: string
  authorId: UniqueEntityId
  questionId: UniqueEntityId
  createdAt: Date
  updatedAt?: Date
}

export class Answer extends Entity<AnswerProps> {
  get content() {
    return this.props.content
  }

  set content(content: string) {
    this.props.content = content
  }

  get authorId() {
    return this.props.authorId
  }

  set authorId(authorId: UniqueEntityId) {
    this.props.authorId = authorId
  }

  get questionId() {
    return this.props.questionId
  }

  set questionId(questionId: UniqueEntityId) {
    this.props.questionId = questionId
  }

  get createdAt() {
    return this.props.createdAt
  }

  set createdAt(createdAt: Date) {
    this.props.createdAt = createdAt
  }

  get updatedAt() {
    return this.props.updatedAt
  }

  set updatedAt(updatedAt: Date | undefined) {
    if (updatedAt === undefined) {
      delete this.props.updatedAt
    } else {
      this.props.updatedAt = updatedAt
    }
  }

  // create a static create function
  static create(props: AnswerProps, id?: UniqueEntityId) {
    const answer = new Answer(props, id)
    return answer
  }
}
