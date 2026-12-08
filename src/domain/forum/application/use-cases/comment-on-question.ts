import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { QuestionComment } from '../../enterprice/entities/question-comment'
import { QuestionCommentRepository } from '../repositories/question-comment-repository'
import { QuestionRepository } from '../repositories/question-repository'

interface CommentOnQuestionRequest {
  questionId: string
  content: string
  authorId: string
}

interface CommentOnQuestionResponse {
  QuestionComment: QuestionComment
}

export class CommentOnQuestion {
  constructor(
    private questionComment: QuestionRepository,
    private questionCommentRepository: QuestionCommentRepository,
  ) {}
  async execute({
    authorId,
    content,
    questionId,
  }: CommentOnQuestionRequest): Promise<CommentOnQuestionResponse> {
    const question = await this.questionComment.findById(questionId)
    if (!question) {
      throw new Error('Question not found')
    }

    const questionComment = QuestionComment.create({
      questionId: new UniqueEntityId(questionId),
      content: content,
      authorId: new UniqueEntityId(authorId),
    })

    await this.questionCommentRepository.create(questionComment)

    return {
      QuestionComment: questionComment,
    }
  }
}
