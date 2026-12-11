import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { QuestionCommentRepository } from '../repositories/question-comment-repository'
import { Either, left, right } from '@/core/either'

interface DeleteQuestionCommentRequest {
  commentId: string
  authorId: string
}

type DeleteQuestionCommentResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {}
>

export class DeleteQuestionCommentUseCase {
  constructor(private repository: QuestionCommentRepository) {}

  async execute({ commentId, authorId }: DeleteQuestionCommentRequest): Promise<DeleteQuestionCommentResponse> {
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
