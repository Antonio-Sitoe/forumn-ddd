import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { findOwnedResource } from '@/core/helpers/find-owned-resource'
import { isBlank } from '@/core/helpers/is-blank'
import { QuestionComment } from '../../enterprise/entities/question-comment'
import { QuestionCommentRepository } from '../repositories/question-comment-repository'
import { Either, left, right } from '@/core/either'

interface EditQuestionCommentRequest {
  commentId: string
  authorId: string
  content: string
}

type EditQuestionCommentResponse = Either<
  ResourceNotFoundError | NotAllowedError | InvalidInputError,
  { questionComment: QuestionComment }
>

export class EditQuestionCommentUseCase {
  constructor(private repository: QuestionCommentRepository) {}

  async execute({
    commentId,
    authorId,
    content,
  }: EditQuestionCommentRequest): Promise<EditQuestionCommentResponse> {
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

    const questionComment = found.value
    questionComment.content = content

    await this.repository.save(questionComment)

    return right({ questionComment })
  }
}
