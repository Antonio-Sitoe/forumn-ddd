import { Either, left, right } from '@/core/either'
import { NotAllowedError } from '@/core/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'

export async function findOwnedResource<
  T extends { authorId: UniqueEntityId },
>(
  find: () => Promise<T | null>,
  authorId: string,
  resourceName: string,
): Promise<Either<ResourceNotFoundError | NotAllowedError, T>> {
  const resource = await find()
  if (!resource) {
    return left(new ResourceNotFoundError(resourceName))
  }

  if (resource.authorId.toString() !== authorId) {
    return left(new NotAllowedError())
  }

  return right(resource)
}
