import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeAnswer } from '@/test/repositories/factories/make-answer'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { EditAnswerUseCase } from './edit-answer'

let repository: InMemoryAnswerRepository
let sut: EditAnswerUseCase

describe('EditAnswerUseCase', () => {
  beforeEach(() => {
    repository = new InMemoryAnswerRepository()
    sut = new EditAnswerUseCase(repository)
  })

  it('edits the content when the author owns it', async () => {
    const item = makeAnswer({ authorId: new UniqueEntityId('author-1') })
    await repository.create(item)

    const { answer } = await sut.execute({
      answerId: item.id.toString(),
      authorId: 'author-1',
      content: 'new content',
    })

    expect(answer.content).toBe('new content')
    expect(answer.updatedAt).toBeInstanceOf(Date)
    expect(repository.items[0]?.content).toBe('new content')
  })

  it('throws when the item does not exist', async () => {
    await expect(
      sut.execute({ answerId: 'missing', authorId: 'author-1', content: 'x' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('does not edit an item owned by another author', async () => {
    const item = makeAnswer({
      authorId: new UniqueEntityId('author-1'),
      content: 'original',
    })
    await repository.create(item)

    await expect(
      sut.execute({
        answerId: item.id.toString(),
        authorId: 'author-2',
        content: 'new content',
      }),
    ).rejects.toBeInstanceOf(NotAllowedError)
    expect(item.content).toBe('original')
    expect(item.updatedAt).toBeUndefined()
  })
})
