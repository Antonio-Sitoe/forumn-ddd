import { AggregateRoot } from '../entities/aggregate-root'
import { UniqueEntityId } from '../entities/unique-entity-id'
import { DomainEvent } from './domain-event'

type DomainEventCallback = (event: DomainEvent) => void | Promise<void>

export class DomainEvents {
  private static handlersMap: Record<string, DomainEventCallback[]> = {}
  private static markedAggregates: AggregateRoot<unknown>[] = []

  public static markAggregateForDispatch(aggregate: AggregateRoot<unknown>) {
    const alreadyMarked = this.findMarkedAggregateByID(aggregate.id)

    if (!alreadyMarked) {
      this.markedAggregates.push(aggregate)
    }
  }

  public static dispatchEventsForAggregate(id: UniqueEntityId) {
    const aggregate = this.findMarkedAggregateByID(id)

    if (aggregate) {
      this.dispatchAggregateEvents(aggregate)
      aggregate.clearEvents()
      this.removeAggregateFromMarkedDispatchList(aggregate)
    }
  }

  public static register<E extends DomainEvent>(
    callback: (event: E) => void | Promise<void>,
    eventClassName: string,
  ) {
    const handlers = this.handlersMap[eventClassName] ?? []
    handlers.push(callback as DomainEventCallback)
    this.handlersMap[eventClassName] = handlers
  }

  public static clearHandlers() {
    this.handlersMap = {}
  }

  public static clearMarkedAggregates() {
    this.markedAggregates = []
  }

  private static dispatchAggregateEvents(aggregate: AggregateRoot<unknown>) {
    aggregate.domainEvents.forEach((event) => this.dispatch(event))
  }

  private static removeAggregateFromMarkedDispatchList(
    aggregate: AggregateRoot<unknown>,
  ) {
    this.markedAggregates = this.markedAggregates.filter(
      (a) => !a.id.equals(aggregate.id),
    )
  }

  private static findMarkedAggregateByID(id: UniqueEntityId) {
    return this.markedAggregates.find((aggregate) => aggregate.id.equals(id))
  }

  private static dispatch(event: DomainEvent) {
    const eventClassName = event.constructor.name
    const handlers = this.handlersMap[eventClassName] ?? []

    for (const handler of handlers) {
      void handler(event)
    }
  }
}
