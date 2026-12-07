import { Question } from '@/domain/forum/enterprice/entities/question'
import { QuestionRepository } from '@/domain/forum/application/repositories/question-repository'

export class InMemoryQuestionRepository implements QuestionRepository {
  private questions: Question[] = []

  async findMany({ page }: { page: number }): Promise<Question[]> {
    const perPage = 10
    const start = (page - 1) * perPage
    const end = start + perPage
    return this.questions.slice(start, end)
  }

  async save(question: Question): Promise<void> {
    const index = this.questions.findIndex(
      (q) => q.id.toString() === question.id.toString(),
    )
    if (index !== -1) {
      this.questions[index] = question
    }
  }
  async create(question: Question): Promise<void> {
    this.questions.push(question)
  }
  async findBySlug(slug: string): Promise<Question | null> {
    const question = this.questions.find(
      (question) => question.slug.value === slug,
    )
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
