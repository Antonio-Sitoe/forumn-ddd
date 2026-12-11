import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { AnswerComment } from '../../enterprise/entities/answer-comment'
import { AnswerCommentRepository } from '../repositories/answer-comment-repository'
import { Either, left, right } from '@/core/either'

interface EditAnswerCommentRequest {
  commentId: string
  authorId: string
  content: string
}

type EditAnswerCommentResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  { answerComment: AnswerComment }
>

export class EditAnswerCommentUseCase {
  constructor(private repository: AnswerCommentRepository) {}

  async execute({ commentId, authorId, content }: EditAnswerCommentRequest): Promise<EditAnswerCommentResponse> {
    const answerComment = await this.repository.findById(commentId)
    if (!answerComment) {
      return left(new ResourceNotFoundError('Comment'))
    }

    if (answerComment.authorId.toString() !== authorId) {
      return left(new NotAllowedError())
    }

    answerComment.content = content

    await this.repository.save(answerComment)

    return right({ answerComment })
  }
}
