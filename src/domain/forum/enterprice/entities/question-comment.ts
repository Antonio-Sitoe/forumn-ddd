import {
  Comment,
  CommentProps,
} from '@/domain/forum/enterprice/entities/comment'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'

export interface QuestionCommentProps extends CommentProps {
  content: string
  authorId: UniqueEntityId
  createdAt: Date
  updatedAt?: Date
  questionId: UniqueEntityId
}

export class QuestionComment extends Comment<QuestionCommentProps> {
  get questionId() {
    return this.props.questionId
  }

  static create(
    props: Omit<QuestionCommentProps, 'createdAt'> & { createdAt?: Date },
    id?: UniqueEntityId,
  ) {
    return new QuestionComment(
      { ...props, createdAt: props.createdAt ?? new Date() },
      id,
    )
  }
}
