import { makeQuestion } from '@/test/repositories/factories/make-question'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { FetchRecentTopicsUseCase } from './fetch-recent-topics'

let questions: InMemoryQuestionRepository
let sut: FetchRecentTopicsUseCase

describe('FetchRecentTopicsUseCase', () => {
  beforeEach(() => {
    questions = new InMemoryQuestionRepository()
    sut = new FetchRecentTopicsUseCase(questions)
  })

  it('fetches questions from newest to oldest, paginated', async () => {
    const created = Array.from({ length: 11 }, (_, day) =>
      makeQuestion({ createdAt: new Date(2026, 0, day + 1) }),
    )
    for (const question of created) {
      await questions.create(question)
    }
    const newestFirst = [...created].reverse()

    const firstPage = await sut.execute({ page: 1 })
    const secondPage = await sut.execute({ page: 2 })

    expect(firstPage.value).toEqual({ questions: newestFirst.slice(0, 10) })
    expect(secondPage.value).toEqual({ questions: newestFirst.slice(10) })
  })

  it('returns an empty list when the requested page has no topics', async () => {
    const result = await sut.execute({ page: 1 })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ questions: [] })
  })
})
