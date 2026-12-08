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
    const { answer } = await sut.execute({
      instructorId: 'instructor-1',
      questionId: 'question-1',
      content: 'This is an answer',
    })

    expect(answer.content).toBe('This is an answer')
    expect(answer.authorId.toString()).toBe('instructor-1')
    expect(answer.questionId.toString()).toBe('question-1')
    expect(answers.items).toEqual([answer])
  })
})
