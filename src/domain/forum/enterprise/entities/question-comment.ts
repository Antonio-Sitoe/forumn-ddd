import {
  Comment,
  CommentProps,
} from '@/domain/forum/enterprise/entities/comment'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'

export interface QuestionCommentProps extends CommentProps {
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
