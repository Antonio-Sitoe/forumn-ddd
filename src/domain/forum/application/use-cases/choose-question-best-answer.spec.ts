import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeAnswer } from '@/test/repositories/factories/make-answer'
import { makeQuestion } from '@/test/repositories/factories/make-question'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { ChooseQuestionBestAnswerUseCase } from './choose-question-best-answer'

let answers: InMemoryAnswerRepository
let questions: InMemoryQuestionRepository
let sut: ChooseQuestionBestAnswerUseCase

describe('ChooseQuestionBestAnswerUseCase', () => {
  beforeEach(() => {
    answers = new InMemoryAnswerRepository()
    questions = new InMemoryQuestionRepository()
    sut = new ChooseQuestionBestAnswerUseCase(answers, questions)
  })

  it('chooses an answer as the best answer for the question author', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('student-1') })
    const answer = makeAnswer({ questionId: question.id })
    await questions.create(question)
    await answers.create(answer)

    const result = await sut.execute({
      questionId: question.id.toString(),
      answerId: answer.id.toString(),
      authorId: 'student-1',
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ question })
    expect(question.bestAnswerId?.equals(answer.id)).toBe(true)
    expect(question.updatedAt).toBeInstanceOf(Date)
  })

  it('returns a ResourceNotFoundError when the answer does not exist', async () => {
    const result = await sut.execute({
      questionId: 'question-1',
      answerId: 'missing-answer',
      authorId: 'student-1',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
  })

  it('returns a ResourceNotFoundError when the question does not exist', async () => {
    const answer = makeAnswer()
    await answers.create(answer)

    const result = await sut.execute({
      questionId: 'missing-question',
      answerId: answer.id.toString(),
      authorId: 'student-1',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
  })

  it('rejects an answer that belongs to another question', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('student-1') })
    const answer = makeAnswer({ questionId: new UniqueEntityId('other') })
    await questions.create(question)
    await answers.create(answer)

    const result = await sut.execute({
      questionId: question.id.toString(),
      answerId: answer.id.toString(),
      authorId: 'student-1',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
    expect(question.bestAnswerId).toBeUndefined()
  })

  it('does not allow another author to choose the best answer', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('student-1') })
    const answer = makeAnswer({ questionId: question.id })
    await questions.create(question)
    await answers.create(answer)

    const result = await sut.execute({
      questionId: question.id.toString(),
      answerId: answer.id.toString(),
      authorId: 'student-2',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
    expect(question.bestAnswerId).toBeUndefined()
  })
})
