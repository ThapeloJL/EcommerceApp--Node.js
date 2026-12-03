// errors/HttpError.ts
export class HttpError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    Object.setPrototypeOf(this, HttpError.prototype); // needed when targeting ES5; harmless otherwise
  }
}