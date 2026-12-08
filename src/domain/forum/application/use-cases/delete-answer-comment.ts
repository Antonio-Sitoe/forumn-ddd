import { AnswerCommentRepository } from '../repositories/answer-comment-repository'

interface DeleteAnswerCommentUseCaseRequest {
  authorId: string
  commentId: string
}

export class DeleteAnswerCommentUseCase {
  constructor(private answerCommentRepository: AnswerCommentRepository) {}

  async execute({ authorId, commentId }: DeleteAnswerCommentUseCaseRequest) {
    const answerComment = await this.answerCommentRepository.findById(commentId)
    if (!answerComment) {
      throw new Error('Comment not found')
    }
    if (answerComment.authorId.toString() !== authorId) {
      throw new Error('Not authorized')
    }
    await this.answerCommentRepository.delete(answerComment)

    return {}
  }
}
