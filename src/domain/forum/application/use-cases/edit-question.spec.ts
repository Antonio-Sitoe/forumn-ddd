import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeQuestion } from '@/test/repositories/factories/make-question'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { EditQuestionUseCase } from './edit-question'

let questions: InMemoryQuestionRepository
let sut: EditQuestionUseCase

describe('EditQuestionUseCase', () => {
  beforeEach(() => {
    questions = new InMemoryQuestionRepository()
    sut = new EditQuestionUseCase(questions)
  })

  it('edits title, content and slug when the author owns it', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await questions.create(question)

    const result = await sut.execute({
      questionId: question.id.toString(),
      authorId: 'author-1',
      title: 'New title',
      content: 'new content',
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ question })
    expect(question.title).toBe('New title')
    expect(question.slug.value).toBe('new-title')
    expect(question.content).toBe('new content')
    expect(question.updatedAt).toBeInstanceOf(Date)
    await expect(questions.findBySlug('new-title')).resolves.toBe(question)
  })

  it('returns a ResourceNotFoundError when the question does not exist', async () => {
    const result = await sut.execute({
      questionId: 'missing-question',
      authorId: 'author-1',
      title: 'New title',
      content: 'new content',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
  })

  it('does not edit a question owned by another author', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await questions.create(question)

    const result = await sut.execute({
      questionId: question.id.toString(),
      authorId: 'author-2',
      title: 'New title',
      content: 'new content',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
    expect(question.updatedAt).toBeUndefined()
  })
})
