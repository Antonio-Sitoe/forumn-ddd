import { QuestionRepository } from '../repositories/question-repository'
import { Question } from '@/domain/forum/enterprise/entities/question'
import { Either, right } from '@/core/either'

interface FetchRecentTopicsRequest {
  page: number
}

type FetchRecentTopicsResponse = Either<null, { questions: Question[] }>

export class FetchRecentTopicsUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({
    page,
  }: FetchRecentTopicsRequest): Promise<FetchRecentTopicsResponse> {
    const questions = await this.questionRepository.findMany({ page })
    return right({ questions })
  }
}
