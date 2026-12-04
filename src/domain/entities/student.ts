import { Entity } from '@/core/entities/entities'

interface StudentProps {
  name: string
  email: string
}

export class Student extends Entity<StudentProps> {}
