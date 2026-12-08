import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { InMemoryAnswerCommentsRepository } from '@/test/repositories/in-memory-answer-comments-repository'
import { Answer } from '../../enterprice/entities/answer'
import { CommentOnAnswer } from './comment-on-answer'

describe('CommentOnAnswer', () => {
  let answers: InMemoryAnswerRepository
  let comments: InMemoryAnswerCommentsRepository
  let sut: CommentOnAnswer

  beforeEach(() => {
    answers = new InMemoryAnswerRepository()
    comments = new InMemoryAnswerCommentsRepository()
    sut = new CommentOnAnswer(answers, comments)
  })

  it('creates a comment on an existing answer', async () => {
    const answer = Answer.create({
      authorId: new UniqueEntityId('answer-author'),
      questionId: new UniqueEntityId('question-1'),
      content: 'Answer',
      createdAt: new Date(),
    })
    await answers.create(answer)

    const { answerComment } = await sut.execute({
      answerId: answer.id.toString(),
      authorId: 'comment-author',
      content: 'New comment',
    })

    expect(answerComment.answerId.toString()).toBe(answer.id.toString())
    expect(answerComment.authorId.toString()).toBe('comment-author')
    expect(answerComment.content).toBe('New comment')
    expect(comments.items).toEqual([answerComment])
  })

  it('rejects comments on a missing answer', async () => {
    await expect(
      sut.execute({
        answerId: 'missing-answer',
        authorId: 'comment-author',
        content: 'New comment',
      }),
    ).rejects.toThrow('Answer not found')
    expect(comments.items).toHaveLength(0)
  })
})
