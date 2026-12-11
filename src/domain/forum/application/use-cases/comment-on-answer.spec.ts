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

    const result = await sut.execute({
      answerId: answer.id.toString(),
      authorId: 'comment-author',
      content: 'New comment',
    })
    const answerComment = comments.items[0]

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ answerComment })
    expect(comments.items).toHaveLength(1)
    expect(answerComment?.answerId.equals(answer.id)).toBe(true)
    expect(answerComment?.authorId.toString()).toBe('comment-author')
    expect(answerComment?.content).toBe('New comment')
  })

  it('rejects comments on a missing answer', async () => {
    const result = await sut.execute({
      answerId: 'missing-answer',
      authorId: 'comment-author',
      content: 'New comment',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
    expect(comments.items).toHaveLength(0)
  })
})
