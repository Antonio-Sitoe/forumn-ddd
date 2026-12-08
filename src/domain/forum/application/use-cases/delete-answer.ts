import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { AnswerRepository } from '../repositories/answer-repository'

interface DeleteAnswerRequest {
  answerId: string
  authorId: string
}

type DeleteAnswerResponse = Record<string, never>

export class DeleteAnswerUseCase {
  constructor(private repository: AnswerRepository) {}

  async execute({ answerId, authorId }: DeleteAnswerRequest): Promise<DeleteAnswerResponse> {
    const item = await this.repository.findById(answerId)
    if (!item) {
      throw new ResourceNotFoundError('Answer')
    }

    if (item.authorId.toString() !== authorId) {
      throw new NotAllowedError()
    }

    await this.repository.delete(item)

    return {}
  }
}
