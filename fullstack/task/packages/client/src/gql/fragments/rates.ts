import { gql } from '@apollo/client'

export const RateFragment = gql`
  fragment RateFragment on Rate {
      id
      country
      currency
      code
      amount
      rate
  }
`