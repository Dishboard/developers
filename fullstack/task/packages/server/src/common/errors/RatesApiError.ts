import { BaseError } from './BaseError'
import { ErrorCode } from './ErrorCode'

export class RatesApiError extends BaseError {
  constructor(
    message = 'Rates cannot be fetched right now.',
    code: ErrorCode = ErrorCode.ratesApiError,
    status = 400,
    preventLogError = false,
  ) {
    super(message, code, status, preventLogError)
    this.name = 'RatesApiError'
  }
}
