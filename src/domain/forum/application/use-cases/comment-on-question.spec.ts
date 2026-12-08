import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { InMemoryQuestionCommentsRepository } from '@/test/repositories/in-memory-question-comments-repository'
import { makeQuestion } from '@/test/repositories/factories/make-question'
import { CommentOnQuestion } from './comment-on-question'

let inMemoryQuestionRepository: InMemoryQuestionRepository
let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository
let sut: CommentOnQuestion

describe('CommentOnQuestion', () => {
  beforeEach(() => {
    inMemoryQuestionRepository = new InMemoryQuestionRepository()
    inMemoryQuestionCommentsRepository = new InMemoryQuestionCommentsRepository()
    sut = new CommentOnQuestion(
      inMemoryQuestionRepository,
      inMemoryQuestionCommentsRepository,
    )
  })

  it('should be able to comment on a question', async () => {
    const question = makeQuestion()
    await inMemoryQuestionRepository.create(question)

    const { QuestionComment } = await sut.execute({
      questionId: question.id.toString(),
      authorId: 'author-1',
      content: 'New comment',
    })

    expect(QuestionComment.content).toBe('New comment')
    expect(QuestionComment.authorId.toString()).toBe('author-1')
    expect(QuestionComment.questionId.toString()).toBe(question.id.toString())
    expect(inMemoryQuestionCommentsRepository.items).toHaveLength(1)
    expect(inMemoryQuestionCommentsRepository.items[0]).toBe(QuestionComment)
  })

  it('throws when the question does not exist', async () => {
    await expect(
      sut.execute({
        questionId: 'missing-question',
        authorId: 'author-1',
        content: 'New comment',
      }),
    ).rejects.toThrow('Question not found')

    expect(inMemoryQuestionCommentsRepository.items).toHaveLength(0)
  })
})
