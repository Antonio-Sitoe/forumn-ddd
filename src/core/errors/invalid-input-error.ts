export class InvalidInputError extends Error {
  constructor(field = 'Input') {
    super(`${field} is invalid`)
    this.name = 'InvalidInputError'
  }
}
