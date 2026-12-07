import { Answer } from '@/domain/forum/enterprice/entities/answer'
import { AnswerRepository } from '../repositories/answer-repository'

export interface FetchQuestionAnswersRequest {
  page: number
  questionId: string
}

export interface FetchQuestionAnswersResponse {
  answers: Answer[]
}

export class FetchQuestionAnswersUseCase {
  constructor(private answerRepository: AnswerRepository) {}

  async execute({
    page,
    questionId,
  }: FetchQuestionAnswersRequest): Promise<FetchQuestionAnswersResponse> {
    const answers = await this.answerRepository.findMany(questionId, { page })
    return { answers }
  }
}
