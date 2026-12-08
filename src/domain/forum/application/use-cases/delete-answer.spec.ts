import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { Answer } from '../../enterprise/entities/answer'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { DeleteAnswerUseCase } from './delete-answer'

let inMemoryAnswerRepository: InMemoryAnswerRepository
let sut: DeleteAnswerUseCase

function makeAnswer(authorId: string) {
  return Answer.create({
    authorId: new UniqueEntityId(authorId),
    questionId: new UniqueEntityId('question-1'),
    content: 'This is an answer',
    createdAt: new Date(),
  })
}

describe('DeleteAnswerUseCase', () => {
  beforeEach(() => {
    inMemoryAnswerRepository = new InMemoryAnswerRepository()
    sut = new DeleteAnswerUseCase(inMemoryAnswerRepository)
  })

  it('deletes an answer', async () => {
    const answer = makeAnswer('instructor-1')
    const answerId = answer.id.toString()

    await inMemoryAnswerRepository.create(answer)
    await sut.execute({ answerId, authorId: 'instructor-1' })

    await expect(
      inMemoryAnswerRepository.findById(answerId),
    ).resolves.toBeNull()
  })

  it('throws when the answer does not exist', async () => {
    await expect(
      sut.execute({ answerId: 'missing-answer', authorId: 'instructor-1' }),
    ).rejects.toThrow('Answer not found')
  })

  it('does not delete an answer owned by another author', async () => {
    const answer = makeAnswer('instructor-1')
    const answerId = answer.id.toString()

    await inMemoryAnswerRepository.create(answer)

    await expect(
      sut.execute({ answerId, authorId: 'instructor-2' }),
    ).rejects.toThrow('Not authorized to delete this answer')
    await expect(
      inMemoryAnswerRepository.findById(answerId),
    ).resolves.toBe(answer)
  })
})
