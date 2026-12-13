import { QuestionAttachment } from '@/domain/forum/enterprise/entities/question-attachment'
import { QuestionAttachmentRepository } from '@/domain/forum/application/repositories/question-attachment-repository'

export class InMemoryQuestionAttachmentRepository implements QuestionAttachmentRepository {
  public items: QuestionAttachment[] = []

  async findManyByQuestionId(
    questionId: string,
  ): Promise<QuestionAttachment[]> {
    return this.items.filter(
      (item) => item.questionId.toString() === questionId,
    )
  }
}
