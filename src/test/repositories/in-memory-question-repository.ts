import { Question } from '@/domain/forum/enterprice/entities/question'
import { QuestionRepository } from '@/domain/forum/application/repositories/question-repository'

export class InMemoryQuestionRepository implements QuestionRepository {
  private questions: Question[] = []

  async create(question: Question): Promise<void> {
    this.questions.push(question)
  }
  async findBySlug(slug: string): Promise<Question | null> {
    const question = this.questions.find((question) => question.slug.value === slug)
    return question ?? null
  }
  async findById(id: string): Promise<Question | null> {
    const question = this.questions.find(
      (question) => question.id.toString() === id,
    )
    return question ?? null
  }
  async delete(question: Question): Promise<void> {
    this.questions = this.questions.filter(
      (q) => q.id.toString() !== question.id.toString(),
    )
  }
}
