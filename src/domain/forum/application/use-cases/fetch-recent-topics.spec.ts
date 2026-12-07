import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { makeQuestion } from '../../enterprice/entities/factories/make-question'
import { FetchRecentTopicsUseCase } from './fetch-recent-topics'

let inMemoryQuestionRepository: InMemoryQuestionRepository
let sut: FetchRecentTopicsUseCase

describe('FetchRecentTopicsUseCase', () => {
  beforeEach(() => {
    inMemoryQuestionRepository = new InMemoryQuestionRepository()
    sut = new FetchRecentTopicsUseCase(inMemoryQuestionRepository)
  })

  it('fetches the requested page of recent topics', async () => {
    const questions = Array.from({ length: 11 }, () => makeQuestion())

    for (const question of questions) {
      await inMemoryQuestionRepository.create(question)
    }

    const firstPage = await sut.execute({ page: 1 })
    const secondPage = await sut.execute({ page: 2 })

    expect(firstPage.questions).toHaveLength(10)
    expect(firstPage.questions).toEqual(questions.slice(0, 10))
    expect(secondPage.questions).toEqual([questions[10]])
  })

  it('returns an empty list when the requested page has no topics', async () => {
    const { questions } = await sut.execute({ page: 1 })

    expect(questions).toEqual([])
  })
})
