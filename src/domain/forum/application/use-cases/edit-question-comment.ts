import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { QuestionComment } from '../../enterprise/entities/question-comment'
import { QuestionCommentRepository } from '../repositories/question-comment-repository'
import { Either, left, right } from '@/core/either'

interface EditQuestionCommentRequest {
  commentId: string
  authorId: string
  content: string
}

type EditQuestionCommentResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  { questionComment: QuestionComment }
>

export class EditQuestionCommentUseCase {
  constructor(private repository: QuestionCommentRepository) {}

  async execute({ commentId, authorId, content }: EditQuestionCommentRequest): Promise<EditQuestionCommentResponse> {
    const questionComment = await this.repository.findById(commentId)
    if (!questionComment) {
      return left(new ResourceNotFoundError('Comment'))
    }

    if (questionComment.authorId.toString() !== authorId) {
      return left(new NotAllowedError())
    }

    questionComment.content = content

    await this.repository.save(questionComment)

    return right({ questionComment })
  }
}
