import { Answer } from '../../enterprice/entities/answer'

export interface AnswerRepository {
  create(answer: Answer): Promise<void>
  findById(id: string): Promise<Answer | null>
  delete(answer: Answer): Promise<void>
}
