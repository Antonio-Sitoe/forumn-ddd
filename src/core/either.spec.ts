import { error } from 'node:console'
import { Either, left, right } from './either'

const doSomething = (x: boolean): Either<string, string> => {
  if (x) return right('Succees')
  else return left('error')
}

test('SUCESS RESULT', () => {
  const sucess = doSomething(true)
  expect(sucess.isRight()).toBe(true)
})

test('error RESULT', () => {
  const error = left(false)
  expect(error.isRight()).toBe(false)
})
