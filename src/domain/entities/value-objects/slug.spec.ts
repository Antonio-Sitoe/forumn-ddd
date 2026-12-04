import { test, expect } from 'vitest'
import { Slug } from './slug'

test('createFromText should create a slug from text', () => {
  const text = 'Hello World!'
  const slug = Slug.createFromText(text)
  expect(slug.value).toBe('hello-world')
})
