import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { Answer } from '../entities/answer'
import { AnswerRepository } from '../repositories/answer-repository'

interface AnswerQuestionRequest {
  questionId: string
  instructorId: string
  content: string
}

export class AnswerQuestionUseCase {
  private answerRepository: AnswerRepository

  constructor(answerRepository: AnswerRepository) {
    this.answerRepository = answerRepository
  }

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
