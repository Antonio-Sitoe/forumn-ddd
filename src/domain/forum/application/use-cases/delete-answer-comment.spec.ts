import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeAnswerComment } from '@/test/repositories/factories/make-answer-comment'
import { InMemoryAnswerCommentsRepository } from '@/test/repositories/in-memory-answer-comments-repository'
import { DeleteAnswerCommentUseCase } from './delete-answer-comment'

let repository: InMemoryAnswerCommentsRepository
let sut: DeleteAnswerCommentUseCase

describe('DeleteAnswerCommentUseCase', () => {
  beforeEach(() => {
    repository = new InMemoryAnswerCommentsRepository()
    sut = new DeleteAnswerCommentUseCase(repository)
  })

  it('deletes only the requested item when the author owns it', async () => {
    const item = makeAnswerComment({ authorId: new UniqueEntityId('author-1') })
    const other = makeAnswerComment({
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
    const item = makeAnswerComment({ authorId: new UniqueEntityId('author-1') })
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
