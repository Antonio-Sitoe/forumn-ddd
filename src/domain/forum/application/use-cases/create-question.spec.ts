import { CreateQuestionUseCase } from './create-question'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'

let inMemoryQuestionRepository: InMemoryQuestionRepository
let sut: CreateQuestionUseCase

describe('CreateQuestionUseCase', () => {
  beforeEach(() => {
    inMemoryQuestionRepository = new InMemoryQuestionRepository()
    sut = new CreateQuestionUseCase(inMemoryQuestionRepository)
  })

  it('creates a question and saves it to the repository', async () => {
    const question = await sut.execute({
      title: 'How to use TypeScript?',
      content: 'I would like to learn TypeScript.',
      authorId: 'student-1',
    })

    expect(question.title).toBe('How to use TypeScript?')
    expect(question.slug.value).toBe('how-to-use-typescript')
    expect(question.content).toBe('I would like to learn TypeScript.')
    expect(question.authorId.toValue()).toBe('student-1')
    expect(question.createdAt).toBeInstanceOf(Date)
    await expect(
      inMemoryQuestionRepository.findBySlug(question.slug.value),
    ).resolves.toBe(question)
  })
})
