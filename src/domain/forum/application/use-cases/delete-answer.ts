import { AnswerRepository } from '../repositories/answer-repository'

interface DeleteAnswerRequest {
  answerId: string
  authorId: string
}

export class DeleteAnswerUseCase {
  constructor(private answerRepository: AnswerRepository) {}

  async execute({ answerId, authorId }: DeleteAnswerRequest) {
    const answer = await this.answerRepository.findById(answerId)

    if (!answer) {
      throw new Error('Answer not found')
    }

    if (answer.authorId.toString() !== authorId) {
      throw new Error('Not authorized to delete this answer')
    }

    await this.answerRepository.delete(answer)
  }
}
