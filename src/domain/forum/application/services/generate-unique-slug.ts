import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug'
import { QuestionRepository } from '../repositories/question-repository'

export async function generateUniqueSlug(
  title: string,
  questionRepository: QuestionRepository,
  currentQuestionId?: string,
): Promise<Slug> {
  const base = Slug.normalize(title)
  let candidate = base
  let suffix = 1

  for (;;) {
    const existing = await questionRepository.findBySlug(candidate)
    if (!existing || existing.id.toString() === currentQuestionId) {
      return Slug.create(candidate)
    }
    suffix += 1
    candidate = `${base}-${suffix}`
  }
}
