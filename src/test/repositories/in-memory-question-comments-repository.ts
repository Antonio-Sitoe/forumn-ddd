import {
  PaginationParams,
  PER_PAGE,
} from '@/core/repositories/interfaces/pagination'
import { QuestionComment } from '@/domain/forum/enterprise/entities/question-comment'
import { QuestionCommentRepository } from '@/domain/forum/application/repositories/question-comment-repository'

export class InMemoryQuestionCommentsRepository implements QuestionCommentRepository {
  public items: QuestionComment[] = []

  async create(questionComment: QuestionComment): Promise<void> {
    this.items.push(questionComment)
  }

  async findById(id: string): Promise<QuestionComment | null> {
    return this.items.find((item) => item.id.toString() === id) ?? null
  }

  async findMany(
    questionId: string,
    { page }: PaginationParams,
  ): Promise<QuestionComment[]> {
    const start = (page - 1) * PER_PAGE
    return this.items
      .filter((item) => item.questionId.toString() === questionId)
      .slice(start, start + PER_PAGE)
  }

  async save(questionComment: QuestionComment): Promise<void> {
    const index = this.items.findIndex((item) =>
      item.id.equals(questionComment.id),
    )
    if (index !== -1) {
      this.items[index] = questionComment
    }
  }

  async delete(questionComment: QuestionComment): Promise<void> {
    this.items = this.items.filter(
      (item) => !item.id.equals(questionComment.id),
    )
  }
}
