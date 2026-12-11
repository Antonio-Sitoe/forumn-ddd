import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { makeAnswer } from '@/test/repositories/factories/make-answer'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { FetchQuestionAnswersUseCase } from './fetch-question-answers'

let answers: InMemoryAnswerRepository
let sut: FetchQuestionAnswersUseCase

describe('FetchQuestionAnswersUseCase', () => {
  beforeEach(() => {
    answers = new InMemoryAnswerRepository()
    sut = new FetchQuestionAnswersUseCase(answers)
  })

  it('fetches the requested page of answers for the question', async () => {
    const questionId = new UniqueEntityId('question-1')
    await answers.create(makeAnswer({ questionId: new UniqueEntityId('q-2') }))
    const questionAnswers = Array.from({ length: 11 }, () =>
      makeAnswer({ questionId }),
    )
    for (const answer of questionAnswers) {
      await answers.create(answer)
    }

    const firstPage = await sut.execute({ questionId: 'question-1', page: 1 })
    const secondPage = await sut.execute({ questionId: 'question-1', page: 2 })

    expect(firstPage.value).toEqual({ answers: questionAnswers.slice(0, 10) })
    expect(secondPage.value).toEqual({ answers: questionAnswers.slice(10) })
  })

  it('returns an empty list when the question has no answers', async () => {
    const result = await sut.execute({ questionId: 'question-1', page: 1 })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ answers: [] })
  })
})
