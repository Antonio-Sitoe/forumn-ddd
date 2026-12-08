import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { Answer } from '@/domain/forum/enterprise/entities/answer'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { FetchQuestionAnswersUseCase } from './fetch-question-answers'

let inMemoryAnswerRepository: InMemoryAnswerRepository
let sut: FetchQuestionAnswersUseCase

function makeAnswer(questionId: string, content: string) {
  return Answer.create({
    authorId: new UniqueEntityId('instructor-1'),
    questionId: new UniqueEntityId(questionId),
    content,
    createdAt: new Date(),
  })
}

describe('FetchQuestionAnswersUseCase', () => {
  beforeEach(() => {
    inMemoryAnswerRepository = new InMemoryAnswerRepository()
    sut = new FetchQuestionAnswersUseCase(inMemoryAnswerRepository)
  })

  it('fetches the requested page of answers for the question', async () => {
    const unrelatedAnswer = makeAnswer('question-2', 'Unrelated answer')
    const answers = Array.from({ length: 11 }, (_, index) =>
      makeAnswer('question-1', `Answer ${index + 1}`),
    )
    await inMemoryAnswerRepository.create(unrelatedAnswer)

    for (const answer of answers) {
      await inMemoryAnswerRepository.create(answer)
    }

    const firstPage = await sut.execute({ questionId: 'question-1', page: 1 })
    const secondPage = await sut.execute({ questionId: 'question-1', page: 2 })

    expect(firstPage.answers).toHaveLength(10)
    expect(firstPage.answers).toEqual(answers.slice(0, 10))
    expect(secondPage.answers).toEqual([answers[10]])
  })

  it('returns an empty list when the question has no answers', async () => {
    const { answers } = await sut.execute({ questionId: 'question-1', page: 1 })

    expect(answers).toEqual([])
  })
})
