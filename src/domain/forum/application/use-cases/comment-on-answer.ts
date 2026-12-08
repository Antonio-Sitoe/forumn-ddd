import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { AnswerComment } from '../../enterprice/entities/answer-comment'
import { AnswerCommentRepository } from '../repositories/answer-comment-repository'
import { AnswerRepository } from '../repositories/answer-repository'

interface CommentOnAnswerRequest {
  answerId: string
  content: string
  authorId: string
}

interface CommentOnAnswerResponse {
  answerComment: AnswerComment
}

export class CommentOnAnswer {
  constructor(
    private answerRepository: AnswerRepository,
    private answerCommentRepository: AnswerCommentRepository,
  ) {}
  async execute({
    authorId,
    content,
    answerId,
  }: CommentOnAnswerRequest): Promise<CommentOnAnswerResponse> {
    const answer = await this.answerRepository.findById(answerId)
    if (!answer) {
      throw new Error('Answer not found')
    }

    const answerComment = AnswerComment.create({
      answerId: new UniqueEntityId(answerId),
      content,
      authorId: new UniqueEntityId(authorId),
    })

    await this.answerCommentRepository.create(answerComment)

    return {
      answerComment,
    }
  }
}
