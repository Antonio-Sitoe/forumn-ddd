import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { makeQuestion } from '@/test/repositories/factories/make-question'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { InMemoryQuestionCommentsRepository } from '@/test/repositories/in-memory-question-comments-repository'
import { CommentOnQuestionUseCase } from './comment-on-question'

let parents: InMemoryQuestionRepository
let comments: InMemoryQuestionCommentsRepository
let sut: CommentOnQuestionUseCase

describe('CommentOnQuestionUseCase', () => {
  beforeEach(() => {
    parents = new InMemoryQuestionRepository()
    comments = new InMemoryQuestionCommentsRepository()
    sut = new CommentOnQuestionUseCase(parents, comments)
  })

  it('creates a comment on an existing question', async () => {
    const question = makeQuestion()
    await parents.create(question)

    const result = await sut.execute({
      questionId: question.id.toString(),
      authorId: 'comment-author',
      content: 'New comment',
    })
    const questionComment = comments.items[0]

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ questionComment })
    expect(comments.items).toHaveLength(1)
    expect(questionComment?.questionId.equals(question.id)).toBe(true)
    expect(questionComment?.authorId.toString()).toBe('comment-author')
    expect(questionComment?.content).toBe('New comment')
  })

  it('rejects comments on a missing question', async () => {
    const result = await sut.execute({
      questionId: 'missing-question',
      authorId: 'comment-author',
      content: 'New comment',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
    expect(comments.items).toHaveLength(0)
  })
})
