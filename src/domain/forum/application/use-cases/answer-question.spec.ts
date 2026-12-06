import { AnswerQuestionUseCase } from './answer-question'

const fakeAnswerRepository = {
  create: async (answer: any) => {
    return Promise.resolve()
  },
  findById: async () => null,
  delete: async () => Promise.resolve(),
}

test('create an answer', async () => {
  const answerQuestion = new AnswerQuestionUseCase(fakeAnswerRepository)

  const answer = await answerQuestion.execute({
    instructorId: 'instructor-1',
    questionId: 'question-1',
    content: 'This is an answer',
  })

  expect(answer.content).toBe('This is an answer')
})
