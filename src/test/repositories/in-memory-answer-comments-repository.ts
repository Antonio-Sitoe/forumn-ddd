import {
  PaginationParams,
  PER_PAGE,
} from '@/core/repositories/interfaces/pagination'
import { AnswerComment } from '@/domain/forum/enterprise/entities/answer-comment'
import { AnswerCommentRepository } from '@/domain/forum/application/repositories/answer-comment-repository'

export class InMemoryAnswerCommentsRepository implements AnswerCommentRepository {
  public items: AnswerComment[] = []

  async create(answerComment: AnswerComment): Promise<void> {
    this.items.push(answerComment)
  }

  async findById(id: string): Promise<AnswerComment | null> {
    return this.items.find((item) => item.id.toString() === id) ?? null
  }

  async findMany(
    answerId: string,
    { page }: PaginationParams,
  ): Promise<AnswerComment[]> {
    const start = (page - 1) * PER_PAGE
    return this.items
      .filter((item) => item.answerId.toString() === answerId)
      .slice(start, start + PER_PAGE)
  }

  async save(answerComment: AnswerComment): Promise<void> {
    const index = this.items.findIndex((item) =>
      item.id.equals(answerComment.id),
    )
    if (index !== -1) {
      this.items[index] = answerComment
    }
  }

  async delete(answerComment: AnswerComment): Promise<void> {
    this.items = this.items.filter((item) => !item.id.equals(answerComment.id))
  }
}
