import { Question } from '../../enterprice/entities/question'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { QuestionRepository } from '../repositories/question-repository'
import { Slug } from '../../enterprice/entities/value-objects/slug'

interface CreateQuestionRequest {
  title: string
  content: string
  authorId: string
}

export class CreateQuestionUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({ title, content, authorId }: CreateQuestionRequest) {
    const question = Question.create({
      title,
      content,
      authorId: new UniqueEntityId(authorId),
      createdAt: new Date(),
      slug: Slug.createFromText(title),
    })

    await this.questionRepository.create(question)
    return question
  }
}
