import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { Slug } from '../value-objects/slug'
import { Question, QuestionProps } from '../question'
import { faker } from '@faker-js/faker'

export function makeQuestion(
  override: Partial<QuestionProps> = {},
  id?: UniqueEntityId,
) {
  const question = Question.create({
    authorId: new UniqueEntityId(),
    ...(id && { id }),
    title: faker.lorem.sentence(),
    slug: Slug.createFromText(faker.lorem.sentence()),
    content: faker.lorem.paragraph(),
    ...override,
  })
  return question
}
