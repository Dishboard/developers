import { registerEnumType as registerEnumTypeGQL } from '@nestjs/graphql'

export enum ErrorCode {
  // generic
  authorizationError = 'authorizationError',
  notFound = 'notFound',

  // rates api does not work
  ratesApiError = 'ratesApiError'
}

registerEnumTypeGQL(ErrorCode, {
  name: 'ErrorCode',
})
