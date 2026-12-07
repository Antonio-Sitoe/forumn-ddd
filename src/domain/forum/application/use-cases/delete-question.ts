import { QuestionRepository } from '../repositories/question-repository'

interface DeleteQuestionRequest {
  questionId: string
  authorId: string
}

export class DeleteQuestionUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({ questionId, authorId }: DeleteQuestionRequest) {
    const question = await this.questionRepository.findById(questionId)
    if (!question) {
      throw new Error('Question not found')
    }
    if (question.authorId.toString() !== authorId) {
      throw new Error('Not authorized to delete this question')
    }
    await this.questionRepository.delete(question)
    return {}
  }
}
