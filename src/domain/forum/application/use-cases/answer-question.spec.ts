import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { AnswerQuestionUseCase } from './answer-question'

let answers: InMemoryAnswerRepository
let sut: AnswerQuestionUseCase

describe('AnswerQuestionUseCase', () => {
  beforeEach(() => {
    answers = new InMemoryAnswerRepository()
    sut = new AnswerQuestionUseCase(answers)
  })

  it('creates an answer', async () => {
    const result = await sut.execute({
      instructorId: 'instructor-1',
      questionId: 'question-1',
      content: 'This is an answer',
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ answer: answers.items[0] })
    expect(answers.items[0]?.content).toBe('This is an answer')
    expect(answers.items[0]?.authorId.toString()).toBe('instructor-1')
    expect(answers.items[0]?.questionId.toString()).toBe('question-1')
  })
})
