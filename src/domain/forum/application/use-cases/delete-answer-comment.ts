import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { findOwnedResource } from '@/core/helpers/find-owned-resource'
import { AnswerCommentRepository } from '../repositories/answer-comment-repository'
import { Either, left, right } from '@/core/either'

interface DeleteAnswerCommentRequest {
  commentId: string
  authorId: string
}

type DeleteAnswerCommentResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  null
>

export class DeleteAnswerCommentUseCase {
  constructor(private repository: AnswerCommentRepository) {}

  async execute({
    commentId,
    authorId,
  }: DeleteAnswerCommentRequest): Promise<DeleteAnswerCommentResponse> {
    const found = await findOwnedResource(
      () => this.repository.findById(commentId),
      authorId,
      'Comment',
    )
    if (found.isLeft()) {
      return left(found.value)
    }

    await this.repository.delete(found.value)

    return right(null)
  }
}
