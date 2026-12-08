import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeAnswer } from '@/test/repositories/factories/make-answer'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { DeleteAnswerUseCase } from './delete-answer'

let repository: InMemoryAnswerRepository
let sut: DeleteAnswerUseCase

describe('DeleteAnswerUseCase', () => {
  beforeEach(() => {
    repository = new InMemoryAnswerRepository()
    sut = new DeleteAnswerUseCase(repository)
  })

  it('deletes only the requested item when the author owns it', async () => {
    const item = makeAnswer({ authorId: new UniqueEntityId('author-1') })
    const other = makeAnswer({ authorId: new UniqueEntityId('author-1') })
    await repository.create(item)
    await repository.create(other)

    await expect(
      sut.execute({ answerId: item.id.toString(), authorId: 'author-1' }),
    ).resolves.toEqual({})
    expect(repository.items).toEqual([other])
  })

  it('throws when the item does not exist', async () => {
    await expect(
      sut.execute({ answerId: 'missing', authorId: 'author-1' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('does not delete an item owned by another author', async () => {
    const item = makeAnswer({ authorId: new UniqueEntityId('author-1') })
    await repository.create(item)

    await expect(
      sut.execute({ answerId: item.id.toString(), authorId: 'author-2' }),
    ).rejects.toBeInstanceOf(NotAllowedError)
    expect(repository.items).toEqual([item])
  })
})
