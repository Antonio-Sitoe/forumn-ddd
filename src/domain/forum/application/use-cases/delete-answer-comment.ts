import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { AnswerCommentRepository } from '../repositories/answer-comment-repository'

interface DeleteAnswerCommentRequest {
  commentId: string
  authorId: string
}

type DeleteAnswerCommentResponse = Record<string, never>

export class DeleteAnswerCommentUseCase {
  constructor(private repository: AnswerCommentRepository) {}

  async execute({ commentId, authorId }: DeleteAnswerCommentRequest): Promise<DeleteAnswerCommentResponse> {
    const item = await this.repository.findById(commentId)
    if (!item) {
      throw new ResourceNotFoundError('Comment')
    }

    if (item.authorId.toString() !== authorId) {
      throw new NotAllowedError()
    }

    await this.repository.delete(item)

    return {}
  }
}
