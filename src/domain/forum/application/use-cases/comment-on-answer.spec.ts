import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeAnswer } from '@/test/repositories/factories/make-answer'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { InMemoryAnswerCommentsRepository } from '@/test/repositories/in-memory-answer-comments-repository'
import { CommentOnAnswerUseCase } from './comment-on-answer'

let parents: InMemoryAnswerRepository
let comments: InMemoryAnswerCommentsRepository
let sut: CommentOnAnswerUseCase

describe('CommentOnAnswerUseCase', () => {
  beforeEach(() => {
    parents = new InMemoryAnswerRepository()
    comments = new InMemoryAnswerCommentsRepository()
    sut = new CommentOnAnswerUseCase(parents, comments)
  })

  it('creates a comment on an existing answer', async () => {
    const answer = makeAnswer()
    await parents.create(answer)

    const { answerComment } = await sut.execute({
      answerId: answer.id.toString(),
      authorId: 'comment-author',
      content: 'New comment',
    })

    expect(answerComment.answerId.equals(answer.id)).toBe(true)
    expect(answerComment.authorId.toString()).toBe('comment-author')
    expect(answerComment.content).toBe('New comment')
    expect(comments.items).toEqual([answerComment])
  })

  it('rejects comments on a missing answer', async () => {
    await expect(
      sut.execute({
        answerId: 'missing-answer',
        authorId: 'comment-author',
        content: 'New comment',
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
    expect(comments.items).toHaveLength(0)
  })
})
