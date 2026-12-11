import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeAnswerComment } from '@/test/repositories/factories/make-answer-comment'
import { InMemoryAnswerCommentsRepository } from '@/test/repositories/in-memory-answer-comments-repository'
import { EditAnswerCommentUseCase } from './edit-answer-comment'

let repository: InMemoryAnswerCommentsRepository
let sut: EditAnswerCommentUseCase

describe('EditAnswerCommentUseCase', () => {
  beforeEach(() => {
    repository = new InMemoryAnswerCommentsRepository()
    sut = new EditAnswerCommentUseCase(repository)
  })

  it('edits the content when the author owns it', async () => {
    const item = makeAnswerComment({ authorId: new UniqueEntityId('author-1') })
    await repository.create(item)

    const result = await sut.execute({
      commentId: item.id.toString(),
      authorId: 'author-1',
      content: 'new content',
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ answerComment: item })
    expect(item.content).toBe('new content')
    expect(item.updatedAt).toBeInstanceOf(Date)
    expect(repository.items[0]?.content).toBe('new content')
  })

  it('returns a ResourceNotFoundError when the item does not exist', async () => {
    const result = await sut.execute({
      commentId: 'missing',
      authorId: 'author-1',
      content: 'x',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
  })

  it('does not edit an item owned by another author', async () => {
    const item = makeAnswerComment({
      authorId: new UniqueEntityId('author-1'),
      content: 'original',
    })
    await repository.create(item)

    const result = await sut.execute({
      commentId: item.id.toString(),
      authorId: 'author-2',
      content: 'new content',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
    expect(item.content).toBe('original')
    expect(item.updatedAt).toBeUndefined()
  })
})
