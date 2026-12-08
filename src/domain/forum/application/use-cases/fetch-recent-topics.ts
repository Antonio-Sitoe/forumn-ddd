import { QuestionRepository } from '../repositories/question-repository'
import { Question } from '@/domain/forum/enterprise/entities/question'

interface FetchRecentTopicsRequest {
  page: number
}

interface FetchRecentTopicsResponse {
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
