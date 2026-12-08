export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
  }
}

export class DatabaseConstraintError extends Error {
  constructor(public readonly code: string) {
    super(code);
  }
}
