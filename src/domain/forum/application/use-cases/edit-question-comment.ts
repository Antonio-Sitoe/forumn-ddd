import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { QuestionComment } from '../../enterprise/entities/question-comment'
import { QuestionCommentRepository } from '../repositories/question-comment-repository'

interface EditQuestionCommentRequest {
  commentId: string
  authorId: string
  content: string
}

interface EditQuestionCommentResponse {
  questionComment: QuestionComment
}

export class EditQuestionCommentUseCase {
  constructor(private repository: QuestionCommentRepository) {}

  async execute({ commentId, authorId, content }: EditQuestionCommentRequest): Promise<EditQuestionCommentResponse> {
    const questionComment = await this.repository.findById(commentId)
    if (!questionComment) {
      throw new ResourceNotFoundError('Comment')
    }

    if (questionComment.authorId.toString() !== authorId) {
      throw new NotAllowedError()
    }

    questionComment.content = content

    await this.repository.save(questionComment)

    return { questionComment }
  }
}
