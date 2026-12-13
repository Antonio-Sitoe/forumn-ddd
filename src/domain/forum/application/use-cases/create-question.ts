import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { isBlank } from '@/core/helpers/is-blank'
import { Slug } from '../../enterprise/entities/value-objects/slug'
import { Question } from '../../enterprise/entities/question'
import { InvalidInputError } from '@/core/errors/invalid-input-error'
import { QuestionRepository } from '../repositories/question-repository'
import { generateUniqueSlug } from '../services/generate-unique-slug'
import { Either, left, right } from '@/core/either'
import { QuestionAttachment } from '../../enterprise/entities/question-attachment'
import { QuestionAttachmentList } from '../../enterprise/entities/question-attachment-list'

interface CreateQuestionRequest {
  authorId: string
  title: string
  content: string
  attachmentsIds?: string[]
}

type CreateQuestionResponse = Either<InvalidInputError, { question: Question }>

export class CreateQuestionUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({
    authorId,
    title,
    content,
    attachmentsIds,
  }: CreateQuestionRequest): Promise<CreateQuestionResponse> {
    if (isBlank(title) || !Slug.isValidText(title)) {
      return left(new InvalidInputError('title'))
    }

    if (isBlank(content)) {
      return left(new InvalidInputError('content'))
    }

    const question = Question.create({
      authorId: new UniqueEntityId(authorId),
      title,
      content,
      slug: await generateUniqueSlug(title, this.questionRepository),
    })

    const questionAttachments =
      attachmentsIds?.map((id) => {
        return QuestionAttachment.create({
          attachmentId: new UniqueEntityId(id),
          questionId: question.id,
        })
      }) ?? []

    question.attachments = new QuestionAttachmentList(questionAttachments)

    await this.questionRepository.create(question)

    return right({ question })
  }
}
