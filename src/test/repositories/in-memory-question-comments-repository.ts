// in memory question commments repository

import { QuestionComment } from '@/domain/forum/enterprice/entities/question-comment'
import { QuestionCommentRepository } from '@/domain/forum/application/repositories/question-comment-repository'

export class InMemoryQuestionCommentsRepository implements QuestionCommentRepository {
  public items: QuestionComment[] = []

  async create(questionComment: QuestionComment): Promise<void> {
    this.items.push(questionComment)
  }

  async findById(id: string): Promise<QuestionComment | null> {
    const questionComment = this.items.find((item) => item.id.toString() === id)
    return questionComment ?? null
  }

  async delete(questionComment: QuestionComment): Promise<void> {
    this.items = this.items.filter(
      (item) => item.id.toString() !== questionComment.id.toString(),
    )
  }
}
