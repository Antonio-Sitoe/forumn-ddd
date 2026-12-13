import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { QuestionAttachment } from '@/domain/forum/enterprise/entities/question-attachment'
import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug'
import { makeQuestion } from '@/test/repositories/factories/make-question'
import { InMemoryQuestionAttachmentRepository } from '@/test/repositories/in-memory-question-attachment-repository'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { EditQuestionUseCase } from './edit-question'

let questions: InMemoryQuestionRepository
let questionAttachments: InMemoryQuestionAttachmentRepository
let sut: EditQuestionUseCase

describe('EditQuestionUseCase', () => {
  beforeEach(() => {
    questions = new InMemoryQuestionRepository()
    questionAttachments = new InMemoryQuestionAttachmentRepository()
    sut = new EditQuestionUseCase(questions, questionAttachments)
  })

  it('edits title, content and slug when the author owns it', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await questions.create(question)

    const result = await sut.execute({
      questionId: question.id.toString(),
      authorId: 'author-1',
      title: 'New title',
      content: 'new content',
      attachmentsIds: [],
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({ question })
    expect(question.title).toBe('New title')
    expect(question.slug.value).toBe('new-title')
    expect(question.content).toBe('new content')
    expect(question.updatedAt).toBeInstanceOf(Date)
    await expect(questions.findBySlug('new-title')).resolves.toBe(question)
  })

  it('returns a ResourceNotFoundError when the question does not exist', async () => {
    const result = await sut.execute({
      questionId: 'missing-question',
      authorId: 'author-1',
      title: 'New title',
      content: 'new content',
      attachmentsIds: [],
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
  })

  it('does not edit a question owned by another author', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await questions.create(question)

    const result = await sut.execute({
      questionId: question.id.toString(),
      authorId: 'author-2',
      title: 'New title',
      content: 'new content',
      attachmentsIds: [],
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
    expect(question.updatedAt).toBeUndefined()
  })

  it('syncs attachments, tracking new and removed ones', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await questions.create(question)
    questionAttachments.items.push(
      QuestionAttachment.create({
        questionId: question.id,
        attachmentId: new UniqueEntityId('1'),
      }),
      QuestionAttachment.create({
        questionId: question.id,
        attachmentId: new UniqueEntityId('2'),
      }),
    )

    const result = await sut.execute({
      questionId: question.id.toString(),
      authorId: 'author-1',
      title: 'New title',
      content: 'new content',
      attachmentsIds: ['1', '3'],
    })

    expect(result.isRight()).toBe(true)
    const { attachments } = question
    expect(
      attachments.getItems().map((a) => a.attachmentId.toString()),
    ).toEqual(['1', '3'])
    expect(
      attachments.getNewItems().map((a) => a.attachmentId.toString()),
    ).toEqual(['3'])
    expect(
      attachments.getRemovedItems().map((a) => a.attachmentId.toString()),
    ).toEqual(['2'])
  })

  it('keeps slugs unique when the new title is already taken', async () => {
    await questions.create(makeQuestion({ slug: Slug.create('taken-title') }))
    const question = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await questions.create(question)

    await sut.execute({
      questionId: question.id.toString(),
      authorId: 'author-1',
      title: 'Taken title',
      content: 'new content',
      attachmentsIds: [],
    })

    expect(question.slug.value).toBe('taken-title-2')
  })

  it('rejects a blank title or content', async () => {
    const question = makeQuestion({ authorId: new UniqueEntityId('author-1') })
    await questions.create(question)

    const result = await sut.execute({
      questionId: question.id.toString(),
      authorId: 'author-1',
      title: '   ',
      content: 'new content',
      attachmentsIds: [],
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(InvalidInputError)
  })
})
