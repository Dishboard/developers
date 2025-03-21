import { registerEnumType as registerEnumTypeGQL } from '@nestjs/graphql'

export enum GetRatesSort {
  newest = 'newest',
  oldest = 'oldest',
}

registerEnumTypeGQL(GetRatesSort, {
  name: 'GetRatesSort',
})
