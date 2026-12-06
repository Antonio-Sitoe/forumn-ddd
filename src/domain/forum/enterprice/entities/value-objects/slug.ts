export class Slug {
  public value: string
  private constructor(value: string) {
    this.value = value
  }

  static create(value: string) {
    return new Slug(value)
  }

  /**
   * Creates a slug from text by lowercasing it, replacing whitespace with
   * hyphens, and removing characters other than word characters and hyphens.
   * @param text The text to convert into a slug.
   * @returns A new `Slug` containing the normalized text.
   */
  static createFromText(text: string) {
    const slug = text
      .normalize('NFKD')
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '')
      .replace(/_/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
    return new Slug(slug)
  }
}
