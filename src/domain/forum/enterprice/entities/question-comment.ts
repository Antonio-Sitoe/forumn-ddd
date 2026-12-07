// make question entiti

export class QuestionComment {
  constructor(
    public id: string,
    public questionId: string,
    public content: string,
  ) {}
}
