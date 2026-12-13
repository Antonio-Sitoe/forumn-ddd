import { DomainEvents } from '@/core/events/domain-events'
import { makeAnswer } from '@/test/repositories/factories/make-answer'
import { makeQuestion } from '@/test/repositories/factories/make-question'
import { InMemoryAnswerRepository } from '@/test/repositories/in-memory-answer-repository'
import { InMemoryNotificationsRepository } from '@/test/repositories/in-memory-notifications-repository'
import { InMemoryQuestionRepository } from '@/test/repositories/in-memory-question-repository'
import { SendNotificationUseCase } from '../use-cases/send-notification'
import { OnAnswerCreated } from './on-answer-created'

let questions: InMemoryQuestionRepository
let answers: InMemoryAnswerRepository
let notifications: InMemoryNotificationsRepository
let sendNotification: SendNotificationUseCase
let executeSpy: ReturnType<typeof vi.spyOn>

describe('OnAnswerCreated', () => {
  beforeEach(() => {
    DomainEvents.clearHandlers()
    DomainEvents.clearMarkedAggregates()

    questions = new InMemoryQuestionRepository()
    answers = new InMemoryAnswerRepository()
    notifications = new InMemoryNotificationsRepository()
    sendNotification = new SendNotificationUseCase(notifications)
    executeSpy = vi.spyOn(sendNotification, 'execute')

    new OnAnswerCreated(questions, sendNotification)
  })

  it('sends a notification to the question author when an answer is created', async () => {
    const question = makeQuestion()
    await questions.create(question)

    await answers.create(makeAnswer({ questionId: question.id }))

    await vi.waitFor(() => expect(executeSpy).toHaveBeenCalledTimes(1))
    expect(notifications.items).toHaveLength(1)
    expect(notifications.items[0]?.recipientId.equals(question.authorId)).toBe(
      true,
    )
  })

  it('does not send a notification when the question does not exist', async () => {
    await answers.create(makeAnswer())

    await new Promise((resolve) => setTimeout(resolve, 10))

    expect(executeSpy).not.toHaveBeenCalled()
    expect(notifications.items).toHaveLength(0)
  })

  it('dispatches the event only once per aggregate', async () => {
    const question = makeQuestion()
    await questions.create(question)
    const answer = makeAnswer({ questionId: question.id })

    await answers.create(answer)
    await answers.create(answer)

    await vi.waitFor(() => expect(executeSpy).toHaveBeenCalledTimes(1))
    await new Promise((resolve) => setTimeout(resolve, 10))
    expect(executeSpy).toHaveBeenCalledTimes(1)
  })
})
