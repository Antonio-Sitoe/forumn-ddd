import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug'
import { makeQuestion } from '@/test/repositories/factories/make-question'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { GetQuestionBySlugUseCase } from './get-question-by-slug'

let questions: InMemoryQuestionRepository
let sut: GetQuestionBySlugUseCase

describe('GetQuestionBySlugUseCase', () => {
  beforeEach(() => {
    questions = new InMemoryQuestionRepository()
    sut = new GetQuestionBySlugUseCase(questions)
  })

  it('gets a question by slug', async () => {
    const newQuestion = makeQuestion({ slug: Slug.create('example-question') })
    await questions.create(newQuestion)

    const { question } = await sut.execute({ slug: 'example-question' })

    expect(question).toBe(newQuestion)
  })

  it('throws when no question has the slug', async () => {
    await expect(
      sut.execute({ slug: 'missing-slug' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
