import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { isBlank } from '@/core/helpers/is-blank'
import { AnswerComment } from '../../enterprise/entities/answer-comment'
import { AnswerCommentRepository } from '../repositories/answer-comment-repository'
import { AnswerRepository } from '../repositories/answer-repository'
import { Either, left, right } from '@/core/either'

interface CommentOnAnswerRequest {
  answerId: string
  authorId: string
  content: string
}

type CommentOnAnswerResponse = Either<
  ResourceNotFoundError | InvalidInputError,
  { answerComment: AnswerComment }
>

export class CommentOnAnswerUseCase {
  constructor(
    private answerRepository: AnswerRepository,
    private answerCommentRepository: AnswerCommentRepository,
  ) {}

  async execute({
    answerId,
    authorId,
    content,
  }: CommentOnAnswerRequest): Promise<CommentOnAnswerResponse> {
    if (isBlank(content)) {
      return left(new InvalidInputError('content'))
    }
    const answer = await this.answerRepository.findById(answerId)
    if (!answer) {
      return left(new ResourceNotFoundError('Answer'))
    }

    const answerComment = AnswerComment.create({
      answerId: answer.id,
      authorId: new UniqueEntityId(authorId),
      content,
    })

    await this.answerCommentRepository.create(answerComment)

    return right({ answerComment })
  }
}
