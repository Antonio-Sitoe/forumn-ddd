import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { QuestionRepository } from '../repositories/question-repository'

interface DeleteQuestionRequest {
  questionId: string
  authorId: string
}

type DeleteQuestionResponse = Record<string, never>

export class DeleteQuestionUseCase {
  constructor(private repository: QuestionRepository) {}

  async execute({ questionId, authorId }: DeleteQuestionRequest): Promise<DeleteQuestionResponse> {
    const item = await this.repository.findById(questionId)
    if (!item) {
      throw new ResourceNotFoundError('Question')
    }

    if (item.authorId.toString() !== authorId) {
      throw new NotAllowedError()
    }

    await this.repository.delete(item)

    return {}
  }
}
