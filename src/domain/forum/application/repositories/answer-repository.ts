import { PaginationParams } from '@/core/repositories/interfaces/pagination'
import { Answer } from '../../enterprise/entities/answer'

export interface AnswerRepository {
  create(answer: Answer): Promise<void>
  findById(id: string): Promise<Answer | null>
  save(answer: Answer): Promise<void>
  findMany(questionId: string, params: PaginationParams): Promise<Answer[]>
  delete(answer: Answer): Promise<void>
}
