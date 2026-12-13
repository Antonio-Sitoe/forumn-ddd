import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { findOwnedResource } from '@/core/helpers/find-owned-resource'
import { QuestionCommentRepository } from '../repositories/question-comment-repository'
import { Either, left, right } from '@/core/either'

interface DeleteQuestionCommentRequest {
  commentId: string
  authorId: string
}

type DeleteQuestionCommentResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  null
>

export class DeleteQuestionCommentUseCase {
  constructor(private repository: QuestionCommentRepository) {}

  async execute({
    commentId,
    authorId,
  }: DeleteQuestionCommentRequest): Promise<DeleteQuestionCommentResponse> {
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
