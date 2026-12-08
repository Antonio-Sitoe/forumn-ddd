import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { InMemoryQuestionCommentsRepository } from '@/test/repositories/in-memory-question-comments-repository'
import { QuestionComment } from '../../enterprise/entities/question-comment'
import { DeleteQuestionCommentUseCase } from './delete-question-comment'

describe('DeleteQuestionCommentUseCase', () => {
  let comments: InMemoryQuestionCommentsRepository
  let sut: DeleteQuestionCommentUseCase

  beforeEach(() => {
    comments = new InMemoryQuestionCommentsRepository()
    sut = new DeleteQuestionCommentUseCase(comments)
  })

  it('deletes only the requested comment when the author owns it', async () => {
    const comment = QuestionComment.create({
      authorId: new UniqueEntityId('author-1'),
      questionId: new UniqueEntityId('question-1'),
      content: 'Comment',
    })
    const otherComment = QuestionComment.create({
      authorId: new UniqueEntityId('author-1'),
      questionId: new UniqueEntityId('question-1'),
      content: 'Other comment',
    })
    await comments.create(comment)
    await comments.create(otherComment)

    await expect(
      sut.execute({ authorId: 'author-1', commentId: comment.id.toString() }),
    ).resolves.toEqual({})
    expect(comments.items).toEqual([otherComment])
  })

  it('rejects a missing comment', async () => {
    await expect(
      sut.execute({ authorId: 'author-1', commentId: 'missing-comment' }),
    ).rejects.toThrow('Comment not found')
    expect(comments.items).toHaveLength(0)
  })

  it('rejects deletion by another author without removing the comment', async () => {
    const comment = QuestionComment.create({
      authorId: new UniqueEntityId('author-1'),
      questionId: new UniqueEntityId('question-1'),
      content: 'Comment',
    })
    await comments.create(comment)

    await expect(
      sut.execute({ authorId: 'another-author', commentId: comment.id.toString() }),
    ).rejects.toThrow('Not authorized')
    expect(comments.items).toEqual([comment])
  })
})
