import { gql } from '@apollo/client'
import { PaginationFragment } from './fragments'
import { RateFragment } from './fragments/rates'

export const GET_RATES = gql`
    query getRates($options: GetRatesOptions!) {
        getRates(options: $options) {
        items {
            ...RateFragment
        }
        pagination {
            ...PaginationFragment
        }
        }
    }
    ${RateFragment}
    ${PaginationFragment}
`


