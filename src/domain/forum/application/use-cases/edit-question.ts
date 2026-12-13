import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { findOwnedResource } from '@/core/helpers/find-owned-resource'
import { isBlank } from '@/core/helpers/is-blank'
import { Slug } from '../../enterprise/entities/value-objects/slug'
import { Question } from '../../enterprise/entities/question'
import { QuestionRepository } from '../repositories/question-repository'
import { generateUniqueSlug } from '../services/generate-unique-slug'
import { Either, left, right } from '@/core/either'
import { QuestionAttachmentRepository } from '../repositories/question-attachment-repository'
import { QuestionAttachmentList } from '../../enterprise/entities/question-attachment-list'
import { QuestionAttachment } from '../../enterprise/entities/question-attachment'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'

interface EditQuestionRequest {
  questionId: string
  authorId: string
  title: string
  content: string
  attachmentsIds: string[]
}

type EditQuestionResponse = Either<
  ResourceNotFoundError | NotAllowedError | InvalidInputError,
  { question: Question }
>

export class EditQuestionUseCase {
  constructor(
    private questionRepository: QuestionRepository,
    private questionAttachmentRepository: QuestionAttachmentRepository,
  ) {}

  async execute({
    questionId,
    authorId,
    title,
    content,
    attachmentsIds,
  }: EditQuestionRequest): Promise<EditQuestionResponse> {
    if (isBlank(title) || !Slug.isValidText(title)) {
      return left(new InvalidInputError('title'))
    }

    if (isBlank(content)) {
      return left(new InvalidInputError('content'))
    }

    const found = await findOwnedResource(
      () => this.questionRepository.findById(questionId),
      authorId,
      'Question',
    )
    if (found.isLeft()) {
      return left(found.value)
    }

    const currentQuestionAttachments =
      await this.questionAttachmentRepository.findManyByQuestionId(questionId)

    const questionAttachmentList = new QuestionAttachmentList(
      currentQuestionAttachments,
    )

    const questionAttachments =
      attachmentsIds?.map((id) => {
        return QuestionAttachment.create({
          attachmentId: new UniqueEntityId(id),
          questionId: question.id,
        })
      }) ?? []

    questionAttachmentList.update(questionAttachments)

    const question = found.value

    if (title !== question.title) {
      question.title = title
      question.slug = await generateUniqueSlug(
        title,
        this.questionRepository,
        question.id.toString(),
      )
    }
    question.content = content
    question.attachments = questionAttachmentList

    await this.questionRepository.save(question)

    return right({ question })
  }
}
