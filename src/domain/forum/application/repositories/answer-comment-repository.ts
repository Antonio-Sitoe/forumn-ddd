import { PaginationParams } from '@/core/repositories/interfaces/pagination'
import { AnswerComment } from '../../enterprise/entities/answer-comment'

export interface AnswerCommentRepository {
  create(answerComment: AnswerComment): Promise<void>
  findById(id: string): Promise<AnswerComment | null>
  findMany(answerId: string, params: PaginationParams): Promise<AnswerComment[]>
  save(answerComment: AnswerComment): Promise<void>
  delete(answerComment: AnswerComment): Promise<void>
}
