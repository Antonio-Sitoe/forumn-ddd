import { AnswerComment } from '../../enterprice/entities/answer-comment'
import { AnswerCommentRepository } from '../repositories/answer-comment-repository'

export interface FetchAnswerCommentsRequest {
  page: number
  AnswerId: string
}

export interface FetchAnswerCommentsResponse {
  AnswerComments: AnswerComment[]
}

export class FetchAnswerCommentsUseCase {
  constructor(private AnswerCommentRepository: AnswerCommentRepository) {}

  async execute({
    page,
    AnswerId,
  }: FetchAnswerCommentsRequest): Promise<FetchAnswerCommentsResponse> {
    const AnswerComments = await this.AnswerCommentRepository.findMany(
      AnswerId,
      { page },
    )
    return { AnswerComments }
  }
}
