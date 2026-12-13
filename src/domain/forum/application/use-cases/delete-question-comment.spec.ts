import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeQuestionComment } from '@/test/repositories/factories/make-question-comment'
import { InMemoryQuestionCommentsRepository } from '@/test/repositories/in-memory-question-comments-repository'
import { DeleteQuestionCommentUseCase } from './delete-question-comment'

let repository: InMemoryQuestionCommentsRepository
let sut: DeleteQuestionCommentUseCase

describe('DeleteQuestionCommentUseCase', () => {
  beforeEach(() => {
    repository = new InMemoryQuestionCommentsRepository()
    sut = new DeleteQuestionCommentUseCase(repository)
  })

  it('deletes only the requested item when the author owns it', async () => {
    const item = makeQuestionComment({
      authorId: new UniqueEntityId('author-1'),
    })
    const other = makeQuestionComment({
      authorId: new UniqueEntityId('author-1'),
    })
    await repository.create(item)
    await repository.create(other)

    const result = await sut.execute({
      commentId: item.id.toString(),
      authorId: 'author-1',
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toBeNull()
    expect(repository.items).toEqual([other])
  })

  it('returns a ResourceNotFoundError when the item does not exist', async () => {
    const result = await sut.execute({
      commentId: 'missing',
      authorId: 'author-1',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
  })

  it('does not delete an item owned by another author', async () => {
    const item = makeQuestionComment({
      authorId: new UniqueEntityId('author-1'),
    })
    await repository.create(item)

    const result = await sut.execute({
      commentId: item.id.toString(),
      authorId: 'author-2',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
    expect(repository.items).toEqual([item])
  })
})
