import { Entity } from '@/core/entities/entities'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'
interface InstructorProps {
  name: string
  email: string
}

export class Instructor extends Entity<InstructorProps> {
  get name() {
    return this.props.name
  }

  set name(name: string) {
    this.props.name = name
  }

  get email() {
    return this.props.email
  }

  set email(email: string) {
    this.props.email = email
  }

  static create(props: InstructorProps, id?: UniqueEntityId) {
    const instructor = new Instructor(props, id)
    return instructor
  }
}
