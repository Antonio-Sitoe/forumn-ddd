import { Entity } from '@/core/entities/entities'

interface AnswerCommentProps {
  answerId: string
  content: string
  authorId: string
  createdAt: Date
  updatedAt?: Date
}

export class AnswerComment extends Entity<AnswerCommentProps> {
  constructor(id: string, props: AnswerCommentProps) {
    super(id, props)
  }
}
