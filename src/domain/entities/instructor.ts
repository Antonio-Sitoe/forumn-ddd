import { Entity } from '@/core/entities/entities'

interface InstructorProps {
  name: string
  email: string
}

export class Instructor extends Entity<InstructorProps> {}
