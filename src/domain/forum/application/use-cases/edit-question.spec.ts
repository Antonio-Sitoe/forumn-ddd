import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { makeQuestion } from '../../enterprice/entities/factories/make-question'
import { EditQuestionUseCase } from './edit-question'

let inMemoryQuestionRepository: InMemoryQuestionRepository
let sut: EditQuestionUseCase

describe('EditQuestionUseCase', () => {
  beforeEach(() => {
    inMemoryQuestionRepository = new InMemoryQuestionRepository()
    sut = new EditQuestionUseCase(inMemoryQuestionRepository)
  })

  it('Edits a question', async () => {
    const question = makeQuestion()
    const questionId = question.id.toString()

    await inMemoryQuestionRepository.create(question)
    await sut.execute({
      questionId,
      authorId: question.authorId.toString(),
      content: 'new content',
      title: 'new title',
    })

    await expect(
      inMemoryQuestionRepository.findById(questionId),
    ).resolves.toMatchObject({
      content: 'new content',
      title: 'new title',
    })
  })

  it('throws when the question does not exist', async () => {
    await expect(
      sut.execute({
        questionId: 'missing-question',
        authorId: 'any-author',
        content: 'new content',
        title: 'new title',
      }),
    ).rejects.toThrow('Question not found')
  })

  it('should not be able to edit a question if not the author', async () => {
    const question = makeQuestion()
    const questionId = question.id.toString()

    await inMemoryQuestionRepository.create(question)

    await expect(
      sut.execute({
        questionId,
        authorId: 'wrong-author',
        content: 'new content',
        title: 'new title',
      }),
    ).rejects.toThrow('Not authorized to edit this question')
  })
})
