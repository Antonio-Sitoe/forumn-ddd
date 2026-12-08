import { AnswerComment } from '@/domain/forum/enterprice/entities/answer-comment'
import { AnswerCommentRepository } from '@/domain/forum/application/repositories/answer-comment-repository'

export class InMemoryAnswerCommentsRepository implements AnswerCommentRepository {
  public items: AnswerComment[] = []

  async create(answerComment: AnswerComment): Promise<void> {
    this.items.push(answerComment)
  }

  async delete(answerComment: AnswerComment): Promise<void> {
    const index = this.items.findIndex((item) => item.id === answerComment.id)
    if (index !== -1) {
      this.items.splice(index, 1)
    }
  }

  async findById(commentId: string): Promise<AnswerComment | null> {
    const comment = this.items.find((item) => item.id.toString() === commentId)
    return comment ?? null
  }

  async findMany(
    answerId: string,
    params: { page: number },
  ): Promise<AnswerComment[]> {
    const page = params.page
    const perPage = 10
    const start = (page - 1) * perPage
    const end = start + perPage
    return this.items
      .filter((item) => item.answerId.toString() === answerId)
      .slice(start, end)
  }
}
