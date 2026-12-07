import { QuestionRepository } from '../repositories/question-repository'
import { Question } from '@/domain/forum/enterprice/entities/question'

interface EditQuestionRequest {
  questionId: string
  authorId: string
  content: string
  title: string
}

interface EditQuestionResponse {
  question: Question
}

export class EditQuestionUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({
    questionId,
    authorId,
    content,
    title,
  }: EditQuestionRequest): Promise<EditQuestionResponse> {
    const question = await this.questionRepository.findById(questionId)
    if (!question) {
      throw new Error('Question not found')
    }
    if (question.authorId.toString() !== authorId) {
      throw new Error('Not authorized to edit this question')
    }

    question.content = content
    question.title = title

    await this.questionRepository.save(question)

    return { question }
  }
}
