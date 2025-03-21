import { Injectable, Logger as NestLogger } from '@nestjs/common'

@Injectable()
export class Logger extends NestLogger {
  error(error: Error | string, stack?: string, context?: string) {
    if (typeof error === 'string') {
      super.error(error, stack, context)
      return
    }

    if (error instanceof Error) {
      // Use the logger's error method to log the error message
      super.error(error.message, error.stack, context)
      return
    }

    console.log(`@Error`, error)
  }
}
