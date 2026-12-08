import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { Answer } from '../../enterprise/entities/answer'
import { AnswerRepository } from '../repositories/answer-repository'

interface EditAnswerRequest {
  answerId: string
  authorId: string
  content: string
}

interface EditAnswerResponse {
  answer: Answer
}

export class EditAnswerUseCase {
  constructor(private repository: AnswerRepository) {}

  async execute({ answerId, authorId, content }: EditAnswerRequest): Promise<EditAnswerResponse> {
    const answer = await this.repository.findById(answerId)
    if (!answer) {
      throw new ResourceNotFoundError('Answer')
    }

    if (answer.authorId.toString() !== authorId) {
      throw new NotAllowedError()
    }

    answer.content = content

    await this.repository.save(answer)

    return { answer }
  }
}
