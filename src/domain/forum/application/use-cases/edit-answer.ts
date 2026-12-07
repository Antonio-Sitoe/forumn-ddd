import { AnswerRepository } from '../repositories/answer-repository'
import { Answer } from '@/domain/forum/enterprice/entities/answer'

interface EditAnswerRequest {
  answerId: string
  authorId: string
  content: string
}

interface EditAnswerResponse {
  answer: Answer
}

export class EditAnswerUseCase {
  constructor(private answerRepository: AnswerRepository) {}

  async execute({
    answerId,
    authorId,
    content,
  }: EditAnswerRequest): Promise<EditAnswerResponse> {
    const answer = await this.answerRepository.findById(answerId)
    if (!answer) {
      throw new Error('Answer not found')
    }
    if (answer.authorId.toString() !== authorId) {
      throw new Error('Not authorized to edit this answer')
    }

    answer.content = content

    await this.answerRepository.save(answer)

    return { answer }
  }
}
