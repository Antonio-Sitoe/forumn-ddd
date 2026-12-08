import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { InMemoryAnswerCommentsRepository } from '@/test/repositories/in-memory-answer-comments-repository'
import { AnswerComment } from '../../enterprice/entities/answer-comment'
import { FetchAnswerCommentsUseCase } from './fetch-answer-comment'

describe('FetchAnswerCommentsUseCase', () => {
  let comments: InMemoryAnswerCommentsRepository
  let sut: FetchAnswerCommentsUseCase

  beforeEach(() => {
    comments = new InMemoryAnswerCommentsRepository()
    sut = new FetchAnswerCommentsUseCase(comments)
  })

  it('fetches the requested page of comments for the answer', async () => {
    const makeComment = (answerId: string, content: string) =>
      AnswerComment.create({
        answerId: new UniqueEntityId(answerId),
        authorId: new UniqueEntityId('author-1'),
        content,
      })
    await comments.create(makeComment('other-answer', 'Unrelated comment'))
    const answerComments = Array.from({ length: 11 }, (_, index) =>
      makeComment('answer-1', `Comment ${index + 1}`),
    )
    for (const comment of answerComments) {
      await comments.create(comment)
    }

    const firstPage = await sut.execute({ AnswerId: 'answer-1', page: 1 })
    const secondPage = await sut.execute({ AnswerId: 'answer-1', page: 2 })

    expect(firstPage.AnswerComments).toEqual(answerComments.slice(0, 10))
    expect(secondPage.AnswerComments).toEqual(answerComments.slice(10))
  })

  it('returns an empty list when the answer has no comments', async () => {
    await expect(
      sut.execute({ AnswerId: 'missing-answer', page: 1 }),
    ).resolves.toEqual({ AnswerComments: [] })
  })
})
