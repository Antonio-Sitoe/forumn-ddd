import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { QuestionRepository } from '../repositories/question-repository'
import { Either, left, right } from '@/core/either'

interface DeleteQuestionRequest {
  questionId: string
  authorId: string
}

type DeleteQuestionResponse = Either<ResourceNotFoundError | NotAllowedError, {}>

export class DeleteQuestionUseCase {
  constructor(private repository: QuestionRepository) {}

  async execute({ questionId, authorId }: DeleteQuestionRequest): Promise<DeleteQuestionResponse> {
    const item = await this.repository.findById(questionId)
    if (!item) {
      return left(new ResourceNotFoundError('Question'))
    }

    if (item.authorId.toString() !== authorId) {
      return left(new NotAllowedError())
    }

    await this.repository.delete(item)

    return right({})
  }
}
