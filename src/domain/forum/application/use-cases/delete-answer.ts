import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { AnswerRepository } from '../repositories/answer-repository'
import { Either, left, right } from '@/core/either'

interface DeleteAnswerRequest {
  answerId: string
  authorId: string
}

type DeleteAnswerResponse = Either<ResourceNotFoundError | NotAllowedError, {}>

export class DeleteAnswerUseCase {
  constructor(private repository: AnswerRepository) {}

  async execute({ answerId, authorId }: DeleteAnswerRequest): Promise<DeleteAnswerResponse> {
    const item = await this.repository.findById(answerId)
    if (!item) {
      return left(new ResourceNotFoundError('Answer'))
    }

    if (item.authorId.toString() !== authorId) {
      return left(new NotAllowedError())
    }

    await this.repository.delete(item)

    return right({})
  }
}
