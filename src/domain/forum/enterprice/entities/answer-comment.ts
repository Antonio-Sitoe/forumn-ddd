import {
  Comment,
  CommentProps,
} from '@/domain/forum/enterprice/entities/comment'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'

export interface AnswerCommentProps extends CommentProps {
  answerId: UniqueEntityId
}

export class AnswerComment extends Comment<AnswerCommentProps> {
  get answerId() {
    return this.props.answerId
  }

  static create(
    props: Omit<AnswerCommentProps, 'createdAt'> & { createdAt?: Date },
    id?: UniqueEntityId,
  ) {
    return new AnswerComment(
      { ...props, createdAt: props.createdAt ?? new Date() },
      id,
    )
  }
}
