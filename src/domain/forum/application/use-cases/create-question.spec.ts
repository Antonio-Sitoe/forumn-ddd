import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { CreateQuestionUseCase } from './create-question'

let questions: InMemoryQuestionRepository
let sut: CreateQuestionUseCase

describe('CreateQuestionUseCase', () => {
  beforeEach(() => {
    questions = new InMemoryQuestionRepository()
    sut = new CreateQuestionUseCase(questions)
  })

  it('creates a question and saves it to the repository', async () => {
    const result = await sut.execute({
      title: 'How to use TypeScript?',
      content: 'I would like to learn TypeScript.',
      authorId: 'student-1',
    })
    const question = questions.items[0]

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ question })
    expect(questions.items).toHaveLength(1)
    expect(question?.title).toBe('How to use TypeScript?')
    expect(question?.slug.value).toBe('how-to-use-typescript')
    expect(question?.content).toBe('I would like to learn TypeScript.')
    expect(question?.authorId.toString()).toBe('student-1')
    expect(question?.createdAt).toBeInstanceOf(Date)
  })
})
