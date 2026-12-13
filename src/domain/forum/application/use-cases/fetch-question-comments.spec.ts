import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { makeQuestionComment } from '@/test/repositories/factories/make-question-comment'
import { InMemoryQuestionCommentsRepository } from '@/test/repositories/in-memory-question-comments-repository'
import { FetchQuestionCommentsUseCase } from './fetch-question-comments'

let comments: InMemoryQuestionCommentsRepository
let sut: FetchQuestionCommentsUseCase

describe('FetchQuestionCommentsUseCase', () => {
  beforeEach(() => {
    comments = new InMemoryQuestionCommentsRepository()
    sut = new FetchQuestionCommentsUseCase(comments)
  })

  it('fetches the requested page of comments for the question', async () => {
    const questionId = new UniqueEntityId('question-1')
    await comments.create(
      makeQuestionComment({ questionId: new UniqueEntityId('other-question') }),
    )
    const questionComments = Array.from({ length: 11 }, () =>
      makeQuestionComment({ questionId }),
    )
    for (const comment of questionComments) {
      await comments.create(comment)
    }

    const firstPage = await sut.execute({ questionId: 'question-1', page: 1 })
    const secondPage = await sut.execute({ questionId: 'question-1', page: 2 })

    expect(firstPage.value).toEqual({
      questionComments: questionComments.slice(0, 10),
    })
    expect(secondPage.value).toEqual({
      questionComments: questionComments.slice(10),
    })
  })

  it('returns an empty list when the question has no comments', async () => {
    const result = await sut.execute({
      questionId: 'missing-question',
      page: 1,
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ questionComments: [] })
  })
})
