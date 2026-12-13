export class Slug {
  public readonly value: string
  private constructor(value: string) {
    this.value = value
  }

  private static readonly FORMAT = /^[a-z0-9]+(-[a-z0-9]+)*$/

  /**
   * Creates a slug from an already normalized value.
   * @throws Error if the value is not lowercase words separated by hyphens.
   */
  static create(value: string) {
    if (!Slug.FORMAT.test(value)) {
      throw new Error(`Invalid slug: "${value}"`)
    }
    return new Slug(value)
  }

  /**
   * Normalizes text by lowercasing it, replacing whitespace with hyphens, and
   * removing characters other than word characters and hyphens. Returns an
   * empty string when nothing usable remains.
   */
  static normalize(text: string) {
    return text
      .normalize('NFKD')
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '')
      .replace(/_/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
  }

  static isValidText(text: string) {
    return Slug.normalize(text) !== ''
  }

  /**
   * Creates a slug from free text.
   * @throws Error if the text has no characters usable in a slug.
   */
  static createFromText(text: string) {
    return Slug.create(Slug.normalize(text))
  }

  equals(other: Slug) {
    return other.value === this.value
  }
}
