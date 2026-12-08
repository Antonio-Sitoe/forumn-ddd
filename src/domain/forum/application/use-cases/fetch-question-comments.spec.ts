import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { InMemoryQuestionCommentsRepository } from '@/test/repositories/in-memory-question-comments-repository'
import { QuestionComment } from '../../enterprise/entities/question-comment'
import { FetchQuestionCommentsUseCase } from './fetch-question-comment'

describe('FetchQuestionCommentsUseCase', () => {
  let comments: InMemoryQuestionCommentsRepository
  let sut: FetchQuestionCommentsUseCase

  beforeEach(() => {
    comments = new InMemoryQuestionCommentsRepository()
    sut = new FetchQuestionCommentsUseCase(comments)
  })

  it('fetches the requested page of comments for the question', async () => {
    const makeComment = (questionId: string, content: string) =>
      QuestionComment.create({
        questionId: new UniqueEntityId(questionId),
        authorId: new UniqueEntityId('author-1'),
        content,
      })
    await comments.create(makeComment('other-question', 'Unrelated comment'))
    const questionComments = Array.from({ length: 11 }, (_, index) =>
      makeComment('question-1', `Comment ${index + 1}`),
    )
    for (const comment of questionComments) {
      await comments.create(comment)
    }

    const firstPage = await sut.execute({ questionId: 'question-1', page: 1 })
    const secondPage = await sut.execute({ questionId: 'question-1', page: 2 })

    expect(firstPage.questionComments).toEqual(questionComments.slice(0, 10))
    expect(secondPage.questionComments).toEqual(questionComments.slice(10))
  })

  it('returns an empty list when the question has no comments', async () => {
    await expect(
      sut.execute({ questionId: 'missing-question', page: 1 }),
    ).resolves.toEqual({ questionComments: [] })
  })
})
