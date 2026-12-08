import { AnswerComment } from '../../enterprice/entities/answer-comment'

export interface AnswerCommentRepository {
  create(answerComment: AnswerComment): Promise<void>
  delete(answerComment: AnswerComment): Promise<void>
  findById(commentId: string): Promise<AnswerComment | null>
}
