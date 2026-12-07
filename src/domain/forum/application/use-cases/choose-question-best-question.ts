import { QuestionRepository } from '../repositories/question-repository'
import { AnswerRepository } from '../repositories/answer-repository'
import { Question } from '@/domain/forum/enterprice/entities/question'

export interface ChooseQuestionBestAnswerRequest {
  questionId: string
  answerId: string
  authorId: string
}

export interface ChooseQuestionBestAnswerResponse {
  question: Question
}

export class ChooseQuestionBestAnswerUseCase {
  constructor(
    private answerRepository: AnswerRepository,
    private questionRepository: QuestionRepository,
  ) {}

  async execute({
    questionId,
    answerId,
    authorId,
  }: ChooseQuestionBestAnswerRequest): Promise<ChooseQuestionBestAnswerResponse> {
    const answer = await this.answerRepository.findById(answerId)

    if (!answer) {
      throw new Error('Answer not found')
    }

    const question = await this.questionRepository.findById(questionId)

    if (!question) {
      throw new Error('Question not found')
    }

    if (question.authorId.toString() !== authorId) {
      throw new Error(
        'Not authorized to choose the best answer for this question',
      )
    }

    question.bestAnswerId = answer.id

    await this.questionRepository.save(question)

    return { question }
  }
}
