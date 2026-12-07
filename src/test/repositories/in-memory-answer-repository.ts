import { Answer } from '@/domain/forum/enterprice/entities/answer'
import { AnswerRepository } from '@/domain/forum/application/repositories/answer-repository'

export class InMemoryAnswerRepository implements AnswerRepository {
  private answers: Answer[] = []

  async create(answer: Answer): Promise<void> {
    this.answers.push(answer)
  }
  async findMany(
    questionId: string,
    { page }: { page: number },
  ): Promise<Answer[]> {
    const start = (page - 1) * 10
    const end = start + 10
    return this.answers
      .filter((answer) => answer.questionId.toString() === questionId)
      .slice(start, end)
  }

  async save(answer: Answer): Promise<void> {
    const index = this.answers.findIndex(
      (q) => q.id.toString() === answer.id.toString(),
    )
    if (index !== -1) {
      this.answers[index] = answer
    }
  }

  async findById(id: string): Promise<Answer | null> {
    const answer = this.answers.find((answer) => answer.id.toString() === id)
    return answer ?? null
  }

  async delete(answer: Answer): Promise<void> {
    this.answers = this.answers.filter(
      (storedAnswer) => storedAnswer.id.toString() !== answer.id.toString(),
    )
  }
}
