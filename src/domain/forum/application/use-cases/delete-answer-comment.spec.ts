import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { InMemoryAnswerCommentsRepository } from '@/test/repositories/in-memory-answer-comments-repository'
import { makeAnswerComment } from '@/test/repositories/factories/make-answer-comment'
import { DeleteAnswerCommentUseCase } from './delete-answer-comment'

describe('DeleteAnswerCommentUseCase', () => {
  let comments: InMemoryAnswerCommentsRepository
  let sut: DeleteAnswerCommentUseCase

  beforeEach(() => {
    comments = new InMemoryAnswerCommentsRepository()
    sut = new DeleteAnswerCommentUseCase(comments)
  })

  it('deletes only the requested comment when the author owns it', async () => {
    const comment = makeAnswerComment({
      authorId: new UniqueEntityId('author-1'),
    })
    const otherComment = makeAnswerComment({
      authorId: new UniqueEntityId('author-1'),
    })
    await comments.create(comment)
    await comments.create(otherComment)

    await expect(
      sut.execute({ authorId: 'author-1', commentId: comment.id.toString() }),
    ).resolves.toEqual({})
    expect(comments.items).toEqual([otherComment])
  })

  it('rejects a missing comment', async () => {
    await expect(
      sut.execute({ authorId: 'author-1', commentId: 'missing-comment' }),
    ).rejects.toThrow('Comment not found')
    expect(comments.items).toHaveLength(0)
  })

  it('rejects deletion by another author without removing the comment', async () => {
    const comment = makeAnswerComment({
      authorId: new UniqueEntityId('author-1'),
    })
    await comments.create(comment)

    await expect(
      sut.execute({
        authorId: 'another-author',
        commentId: comment.id.toString(),
      }),
    ).rejects.toThrow('Not authorized')
    expect(comments.items).toEqual([comment])
  })
})
