import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { findOwnedResource } from '@/core/helpers/find-owned-resource'
import { QuestionRepository } from '../repositories/question-repository'
import { Either, left, right } from '@/core/either'

interface DeleteQuestionRequest {
  questionId: string
  authorId: string
}

type DeleteQuestionResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  null
>

export class DeleteQuestionUseCase {
  constructor(private repository: QuestionRepository) {}

  async execute({
    questionId,
    authorId,
  }: DeleteQuestionRequest): Promise<DeleteQuestionResponse> {
    const found = await findOwnedResource(
      () => this.repository.findById(questionId),
      authorId,
      'Question',
    )
    if (found.isLeft()) {
      return left(found.value)
    }

    await this.repository.delete(found.value)

    return right(null)
  }
}
