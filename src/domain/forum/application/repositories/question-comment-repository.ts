import { QuestionComment } from '../../enterprice/entities/question-comment'

export interface QuestionCommentRepository {
  create(questionComment: QuestionComment): Promise<void>
  findById(id: string): Promise<QuestionComment | null>
  delete(QuestionComment: QuestionComment): Promise<void>
}
