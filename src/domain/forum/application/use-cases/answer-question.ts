import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { isBlank } from '@/core/helpers/is-blank'
import { Answer } from '../../enterprise/entities/answer'
import { AnswerRepository } from '../repositories/answer-repository'
import { Either, left, right } from '@/core/either'

interface AnswerQuestionRequest {
  questionId: string
  instructorId: string
  content: string
}

type AnswerQuestionResponse = Either<InvalidInputError, { answer: Answer }>

export class AnswerQuestionUseCase {
  constructor(private answerRepository: AnswerRepository) {}

  async execute({
    content,
    instructorId,
    questionId,
  }: AnswerQuestionRequest): Promise<AnswerQuestionResponse> {
    if (isBlank(content)) {
      return left(new InvalidInputError('content'))
    }
    const answer = Answer.create({
      content,
      authorId: new UniqueEntityId(instructorId),
      questionId: new UniqueEntityId(questionId),
    })

    await this.answerRepository.create(answer)

    return right({ answer })
  }
}
