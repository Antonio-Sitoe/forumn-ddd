import { QuestionCommentRepository } from '../repositories/question-comment-repository'

interface DeleteQuestionCommentUseCaseRequest {
  authorId: string
  commentId: string
}

export class DeleteQuestionCommentUseCase {
  constructor(
    private questionCommentRepository: QuestionCommentRepository,
  ) {}

  async execute({ authorId, commentId }: DeleteQuestionCommentUseCaseRequest) {
    const questionComment =
      await this.questionCommentRepository.findById(commentId)
    if (!questionComment) {
      throw new Error('Comment not found')
    }
    if (questionComment.authorId.toString() !== authorId) {
      throw new Error('Not authorized')
    }
    await this.questionCommentRepository.delete(questionComment)

    return {}
  }
}
