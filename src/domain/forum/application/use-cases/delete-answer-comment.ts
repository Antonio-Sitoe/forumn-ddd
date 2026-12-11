import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { AnswerCommentRepository } from '../repositories/answer-comment-repository'
import { Either, left, right } from '@/core/either'

interface DeleteAnswerCommentRequest {
  commentId: string
  authorId: string
}

type DeleteAnswerCommentResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {}
>

export class DeleteAnswerCommentUseCase {
  constructor(private repository: AnswerCommentRepository) {}

  async execute({
    commentId,
    authorId,
  }: DeleteAnswerCommentRequest): Promise<DeleteAnswerCommentResponse> {
    const item = await this.repository.findById(commentId)
    if (!item) {
      return left(new ResourceNotFoundError('Comment'))
    }

    if (item.authorId.toString() !== authorId) {
      return left(new NotAllowedError())
    }

    await this.repository.delete(item)

    return right({})
  }
}
