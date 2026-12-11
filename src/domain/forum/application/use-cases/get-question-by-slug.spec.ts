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

    const result = await sut.execute({ slug: 'example-question' })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ question: newQuestion })
  })

  it('returns a ResourceNotFoundError when no question has the slug', async () => {
    const result = await sut.execute({ slug: 'missing-slug' })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
  })
})
