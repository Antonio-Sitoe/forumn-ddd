import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { findOwnedResource } from '@/core/helpers/find-owned-resource'
import { isBlank } from '@/core/helpers/is-blank'
import { AnswerComment } from '../../enterprise/entities/answer-comment'
import { AnswerCommentRepository } from '../repositories/answer-comment-repository'
import { Either, left, right } from '@/core/either'

interface EditAnswerCommentRequest {
  commentId: string
  authorId: string
  content: string
}

type EditAnswerCommentResponse = Either<
  ResourceNotFoundError | NotAllowedError | InvalidInputError,
  { answerComment: AnswerComment }
>

export class EditAnswerCommentUseCase {
  constructor(private repository: AnswerCommentRepository) {}

  async execute({
    commentId,
    authorId,
    content,
  }: EditAnswerCommentRequest): Promise<EditAnswerCommentResponse> {
    if (isBlank(content)) {
      return left(new InvalidInputError('content'))
    }

    const found = await findOwnedResource(
      () => this.repository.findById(commentId),
      authorId,
      'Comment',
    )
    if (found.isLeft()) {
      return left(found.value)
    }

    const answerComment = found.value
    answerComment.content = content

    await this.repository.save(answerComment)

    return right({ answerComment })
  }
}
