import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeQuestion } from '@/test/repositories/factories/make-question'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { DeleteQuestionUseCase } from './delete-question'

let repository: InMemoryQuestionRepository
let sut: DeleteQuestionUseCase

describe('DeleteQuestionUseCase', () => {
  beforeEach(() => {
    repository = new InMemoryQuestionRepository()
    sut = new DeleteQuestionUseCase(repository)
  })

  it('deletes only the requested item when the author owns it', async () => {
    const item = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    const other = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await repository.create(item)
    await repository.create(other)

    await expect(
      sut.execute({ questionId: item.id.toString(), authorId: 'author-1' }),
    ).resolves.toEqual({})
    expect(repository.items).toEqual([other])
  })

  it('throws when the item does not exist', async () => {
    await expect(
      sut.execute({ questionId: 'missing', authorId: 'author-1' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('does not delete an item owned by another author', async () => {
    const item = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await repository.create(item)

    await expect(
      sut.execute({ questionId: item.id.toString(), authorId: 'author-2' }),
    ).rejects.toBeInstanceOf(NotAllowedError)
    expect(repository.items).toEqual([item])
  })
})
