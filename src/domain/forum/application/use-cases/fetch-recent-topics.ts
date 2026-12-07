import { QuestionRepository } from '../repositories/question-repository'
import { Question } from '@/domain/forum/enterprice/entities/question'

export interface FetchRecentTopicsRequest {
  page: number
}

export interface FetchRecentTopicsResponse {
  questions: Question[]
}

export class FetchRecentTopicsUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({
    page,
  }: FetchRecentTopicsRequest): Promise<FetchRecentTopicsResponse> {
    const questions = await this.questionRepository.findMany({ page })
    return { questions }
  }
}
