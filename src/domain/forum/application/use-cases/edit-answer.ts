import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { findOwnedResource } from '@/core/helpers/find-owned-resource'
import { isBlank } from '@/core/helpers/is-blank'
import { Answer } from '../../enterprise/entities/answer'
import { AnswerRepository } from '../repositories/answer-repository'
import { Either, left, right } from '@/core/either'

interface EditAnswerRequest {
  answerId: string
  authorId: string
  content: string
}

type EditAnswerResponse = Either<
  ResourceNotFoundError | NotAllowedError | InvalidInputError,
  { answer: Answer }
>

export class EditAnswerUseCase {
  constructor(private repository: AnswerRepository) {}

  async execute({
    answerId,
    authorId,
    content,
  }: EditAnswerRequest): Promise<EditAnswerResponse> {
    if (isBlank(content)) {
      return left(new InvalidInputError('content'))
    }

    const found = await findOwnedResource(
      () => this.repository.findById(answerId),
      authorId,
      'Answer',
    )
    if (found.isLeft()) {
      return left(found.value)
    }

    const answer = found.value
    answer.content = content

    await this.repository.save(answer)

    return right({ answer })
  }
}
