import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { QuestionCommentRepository } from '../repositories/question-comment-repository'

interface DeleteQuestionCommentRequest {
  commentId: string
  authorId: string
}

type DeleteQuestionCommentResponse = Record<string, never>

export class DeleteQuestionCommentUseCase {
  constructor(private repository: QuestionCommentRepository) {}

  async execute({ commentId, authorId }: DeleteQuestionCommentRequest): Promise<DeleteQuestionCommentResponse> {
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
