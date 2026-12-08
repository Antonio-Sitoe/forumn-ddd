import { QuestionComment } from '../../enterprice/entities/question-comment'
import { QuestionCommentRepository } from '../repositories/question-comment-repository'

export interface FetchQuestionCommentsRequest {
  page: number
  questionId: string
}

export interface FetchQuestionCommentsResponse {
  questionComments: QuestionComment[]
}

export class FetchQuestionCommentsUseCase {
  constructor(private questionCommentRepository: QuestionCommentRepository) {}

  async execute({
    page,
    questionId,
  }: FetchQuestionCommentsRequest): Promise<FetchQuestionCommentsResponse> {
    const questionComments = await this.questionCommentRepository.findMany(
      questionId,
      { page },
    )
    return { questionComments }
  }
}
