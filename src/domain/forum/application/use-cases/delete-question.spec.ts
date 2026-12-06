import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { makeQuestion } from '../../enterprice/entities/factories/make-question'
import { DeleteQuestionUseCase } from './delete-question'

let inMemoryQuestionRepository: InMemoryQuestionRepository
let sut: DeleteQuestionUseCase

describe('DeleteQuestionUseCase', () => {
  beforeEach(() => {
    inMemoryQuestionRepository = new InMemoryQuestionRepository()
    sut = new DeleteQuestionUseCase(inMemoryQuestionRepository)
  })

  it('deletes a question', async () => {
    const question = makeQuestion()
    const questionId = question.id.toString()

    await inMemoryQuestionRepository.create(question)
    await sut.execute({ questionId, authorId: question.authorId.toString() })

    await expect(
      inMemoryQuestionRepository.findById(questionId),
    ).resolves.toBeNull()
  })

  it('throws when the question does not exist', async () => {
    await expect(
      sut.execute({ questionId: 'missing-question', authorId: 'any-author' }),
    ).rejects.toThrow('Question not found')
  })

  it('should not be able to delete a question if not the author', async () => {
    const question = makeQuestion()
    const questionId = question.id.toString()

    await inMemoryQuestionRepository.create(question)

    await expect(
      sut.execute({ questionId, authorId: 'wrong-author' }),
    ).rejects.toThrow('Not authorized to delete this question')
  })
})
