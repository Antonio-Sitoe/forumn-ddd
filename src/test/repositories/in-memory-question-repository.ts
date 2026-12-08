import {
  PaginationParams,
  PER_PAGE,
} from '@/core/repositories/interfaces/pagination'
import { Question } from '@/domain/forum/enterprise/entities/question'
import { QuestionRepository } from '@/domain/forum/application/repositories/question-repository'

export class InMemoryQuestionRepository implements QuestionRepository {
  public items: Question[] = []

  async create(question: Question): Promise<void> {
    this.items.push(question)
  }

  async findById(id: string): Promise<Question | null> {
    return this.items.find((item) => item.id.toString() === id) ?? null
  }

  async findBySlug(slug: string): Promise<Question | null> {
    return this.items.find((item) => item.slug.value === slug) ?? null
  }

  async findMany({ page }: PaginationParams): Promise<Question[]> {
    const start = (page - 1) * PER_PAGE
    return [...this.items]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(start, start + PER_PAGE)
  }

  async save(question: Question): Promise<void> {
    const index = this.items.findIndex((item) => item.id.equals(question.id))
    if (index !== -1) {
      this.items[index] = question
    }
  }

  async delete(question: Question): Promise<void> {
    this.items = this.items.filter((item) => !item.id.equals(question.id))
  }
}
