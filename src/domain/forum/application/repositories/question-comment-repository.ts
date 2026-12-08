import { PaginationParams } from '@/core/repositories/interfaces/pagination'
import { QuestionComment } from '../../enterprise/entities/question-comment'

export interface QuestionCommentRepository {
  create(questionComment: QuestionComment): Promise<void>
  findById(id: string): Promise<QuestionComment | null>
  findMany(
    questionId: string,
    params: PaginationParams,
  ): Promise<QuestionComment[]>
  save(questionComment: QuestionComment): Promise<void>
  delete(questionComment: QuestionComment): Promise<void>
}
