import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { makeAnswerComment } from '@/test/repositories/factories/make-answer-comment'
import { InMemoryAnswerCommentsRepository } from '@/test/repositories/in-memory-answer-comments-repository'
import { FetchAnswerCommentsUseCase } from './fetch-answer-comments'

let comments: InMemoryAnswerCommentsRepository
let sut: FetchAnswerCommentsUseCase

describe('FetchAnswerCommentsUseCase', () => {
  beforeEach(() => {
    comments = new InMemoryAnswerCommentsRepository()
    sut = new FetchAnswerCommentsUseCase(comments)
  })

  it('fetches the requested page of comments for the answer', async () => {
    const answerId = new UniqueEntityId('answer-1')
    await comments.create(makeAnswerComment({ answerId: new UniqueEntityId('other-answer') }))
    const answerComments = Array.from({ length: 11 }, () => makeAnswerComment({ answerId }))
    for (const comment of answerComments) {
      await comments.create(comment)
    }

    const firstPage = await sut.execute({ answerId: 'answer-1', page: 1 })
    const secondPage = await sut.execute({ answerId: 'answer-1', page: 2 })

    expect(firstPage.answerComments).toEqual(answerComments.slice(0, 10))
    expect(secondPage.answerComments).toEqual(answerComments.slice(10))
  })

  it('returns an empty list when the answer has no comments', async () => {
    await expect(
      sut.execute({ answerId: 'missing-answer', page: 1 }),
    ).resolves.toEqual({ answerComments: [] })
  })
})
