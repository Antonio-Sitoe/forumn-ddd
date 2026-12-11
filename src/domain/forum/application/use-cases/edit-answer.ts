import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { Answer } from '../../enterprise/entities/answer'
import { AnswerRepository } from '../repositories/answer-repository'
import { Either, left, right } from '@/core/either'

interface EditAnswerRequest {
  answerId: string
  authorId: string
  content: string
}

type EditAnswerResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  { answer: Answer }
>

export class EditAnswerUseCase {
  constructor(private repository: AnswerRepository) {}

  async execute({ answerId, authorId, content }: EditAnswerRequest): Promise<EditAnswerResponse> {
    const answer = await this.repository.findById(answerId)
    if (!answer) {
      return left(new ResourceNotFoundError('Answer'))
    }

    if (answer.authorId.toString() !== authorId) {
      return left(new NotAllowedError())
    }

    answer.content = content

    await this.repository.save(answer)

    return right({ answer })
  }
}
