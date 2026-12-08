import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { Question } from '../../enterprise/entities/question'
import { QuestionRepository } from '../repositories/question-repository'

interface EditQuestionRequest {
  questionId: string
  authorId: string
  title: string
  content: string
}

interface EditQuestionResponse {
  question: Question
}

export class EditQuestionUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({
    questionId,
    authorId,
    title,
    content,
  }: EditQuestionRequest): Promise<EditQuestionResponse> {
    const question = await this.questionRepository.findById(questionId)
    if (!question) {
      throw new ResourceNotFoundError('Question')
    }

    if (question.authorId.toString() !== authorId) {
      throw new NotAllowedError()
    }

    question.title = title
    question.content = content

    await this.questionRepository.save(question)

    return { question }
  }
}
