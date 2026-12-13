import {
  PaginationParams,
  PER_PAGE,
} from '@/core/repositories/interfaces/pagination'
import { DomainEvents } from '@/core/events/domain-events'
import { Answer } from '@/domain/forum/enterprise/entities/answer'
import { AnswerRepository } from '@/domain/forum/application/repositories/answer-repository'

export class InMemoryAnswerRepository implements AnswerRepository {
  public items: Answer[] = []

  async create(answer: Answer): Promise<void> {
    this.items.push(answer)

    DomainEvents.dispatchEventsForAggregate(answer.id)
  }

  async findById(id: string): Promise<Answer | null> {
    return this.items.find((item) => item.id.toString() === id) ?? null
  }

  async findMany(
    questionId: string,
    { page }: PaginationParams,
  ): Promise<Answer[]> {
    const start = (page - 1) * PER_PAGE
    return this.items
      .filter((item) => item.questionId.toString() === questionId)
      .slice(start, start + PER_PAGE)
  }

  async save(answer: Answer): Promise<void> {
    const index = this.items.findIndex((item) => item.id.equals(answer.id))
    if (index !== -1) {
      this.items[index] = answer
    }
  }

  async delete(answer: Answer): Promise<void> {
    this.items = this.items.filter((item) => !item.id.equals(answer.id))
  }
}
