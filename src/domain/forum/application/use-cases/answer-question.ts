import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { Answer } from '../../enterprice/entities/answer'
import { AnswerRepository } from '../repositories/answer-repository'

interface AnswerQuestionRequest {
  questionId: string
  instructorId: string
  content: string
}

export class AnswerQuestionUseCase {
  constructor(private answerRepository: AnswerRepository) {}

  async execute({ content, instructorId, questionId }: AnswerQuestionRequest) {
    const answer = Answer.create({
      content,
      authorId: new UniqueEntityId(instructorId),
      questionId: new UniqueEntityId(questionId),
      createdAt: new Date(),
    })

    await this.answerRepository.create(answer)
    return answer
  }
}
