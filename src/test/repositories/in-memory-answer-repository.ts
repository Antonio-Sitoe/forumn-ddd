import { Answer } from '@/domain/forum/enterprice/entities/answer'
import { AnswerRepository } from '@/domain/forum/application/repositories/answer-repository'

export class InMemoryAnswerRepository implements AnswerRepository {
  private answers: Answer[] = []

  async create(answer: Answer): Promise<void> {
    this.answers.push(answer)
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