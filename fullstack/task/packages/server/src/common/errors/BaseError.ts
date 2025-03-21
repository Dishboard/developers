import { ErrorCode } from "./ErrorCode"

export abstract class BaseError extends Error {
  public status: number
  public code: ErrorCode
  public preventLogError: boolean

  constructor(
    message: string,
    code: ErrorCode,
    status: number,
    preventLogError = false,
  ) {
    super(message)
    this.code = code
    this.status = status
    this.preventLogError = preventLogError
  }
}
