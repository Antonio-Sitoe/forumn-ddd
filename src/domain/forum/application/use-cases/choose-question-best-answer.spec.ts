import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { Answer } from '@/domain/forum/enterprise/entities/answer'
import { Question } from '@/domain/forum/enterprise/entities/question'
import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { ChooseQuestionBestAnswerUseCase } from './choose-question-best-question'

let inMemoryAnswerRepository: InMemoryAnswerRepository
let inMemoryQuestionRepository: InMemoryQuestionRepository
let sut: ChooseQuestionBestAnswerUseCase

function makeQuestion(authorId: string) {
  return Question.create({
    title: 'How to use TypeScript?',
    slug: Slug.create('how-to-use-typescript'),
    content: 'I would like to learn TypeScript.',
    authorId: new UniqueEntityId(authorId),
  })
}

function makeAnswer(questionId: string) {
  return Answer.create({
    authorId: new UniqueEntityId('instructor-1'),
    questionId: new UniqueEntityId(questionId),
    content: 'This is an answer',
    createdAt: new Date(),
  })
}

describe('ChooseQuestionBestAnswerUseCase', () => {
  beforeEach(() => {
    inMemoryAnswerRepository = new InMemoryAnswerRepository()
    inMemoryQuestionRepository = new InMemoryQuestionRepository()
    sut = new ChooseQuestionBestAnswerUseCase(
      inMemoryAnswerRepository,
      inMemoryQuestionRepository,
    )
  })

  it('chooses an answer as the best answer for the question author', async () => {
    const question = makeQuestion('student-1')
    const answer = makeAnswer(question.id.toString())
    await inMemoryQuestionRepository.create(question)
    await inMemoryAnswerRepository.create(answer)

    const result = await sut.execute({
      questionId: question.id.toString(),
      answerId: answer.id.toString(),
      authorId: 'student-1',
    })

    expect(result.question.bestAnswerId?.toString()).toBe(answer.id.toString())
    await expect(
      inMemoryQuestionRepository.findById(question.id.toString()),
    ).resolves.toBe(question)
  })

  it('throws when the answer does not exist', async () => {
    await expect(
      sut.execute({
        questionId: 'question-1',
        answerId: 'missing-answer',
        authorId: 'student-1',
      }),
    ).rejects.toThrow('Answer not found')
  })

  it('throws when the question does not exist', async () => {
    const answer = makeAnswer('question-1')
    await inMemoryAnswerRepository.create(answer)

    await expect(
      sut.execute({
        questionId: 'missing-question',
        answerId: answer.id.toString(),
        authorId: 'student-1',
      }),
    ).rejects.toThrow('Question not found')
  })

  it('does not allow another author to choose the best answer', async () => {
    const question = makeQuestion('student-1')
    const answer = makeAnswer(question.id.toString())
    await inMemoryQuestionRepository.create(question)
    await inMemoryAnswerRepository.create(answer)

    await expect(
      sut.execute({
        questionId: question.id.toString(),
        answerId: answer.id.toString(),
        authorId: 'student-2',
      }),
    ).rejects.toThrow(
      'Not authorized to choose the best answer for this question',
    )
    expect(question.bestAnswerId).toBeUndefined()
  })
})
