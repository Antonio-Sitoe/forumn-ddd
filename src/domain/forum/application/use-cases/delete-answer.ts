import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { findOwnedResource } from '@/core/helpers/find-owned-resource'
import { AnswerRepository } from '../repositories/answer-repository'
import { Either, left, right } from '@/core/either'

interface DeleteAnswerRequest {
  answerId: string
  authorId: string
}

type DeleteAnswerResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  null
>

export class DeleteAnswerUseCase {
  constructor(private repository: AnswerRepository) {}

  async execute({
    answerId,
    authorId,
  }: DeleteAnswerRequest): Promise<DeleteAnswerResponse> {
    const found = await findOwnedResource(
      () => this.repository.findById(answerId),
      authorId,
      'Answer',
    )
    if (found.isLeft()) {
      return left(found.value)
    }

    await this.repository.delete(found.value)

    return right(null)
  }
}
