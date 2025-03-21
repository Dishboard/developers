export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type CreateExampleInputType = {
  name: Scalars['String']['input'];
  value: Scalars['String']['input'];
};

export type Example = {
  __typename?: 'Example';
  createdAtUtc: Scalars['DateTime']['output'];
  deleteDateUtc: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  updatedAtUtc: Maybe<Scalars['DateTime']['output']>;
  value: Scalars['String']['output'];
  version: Scalars['Int']['output'];
};

export type GetRatesFilters = {
  amount: InputMaybe<Scalars['Int']['input']>;
};

export type GetRatesOptions = {
  filters: InputMaybe<GetRatesFilters>;
  limit: InputMaybe<Scalars['Int']['input']>;
  skip: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<GetRatesSort>;
};

export type GetRatesResponse = {
  __typename?: 'GetRatesResponse';
  items: Array<Rate>;
  pagination: Pagination;
};

export enum GetRatesSort {
  newest = 'newest',
  oldest = 'oldest'
}

export type Mutation = {
  __typename?: 'Mutation';
  createExample: Example;
  updateExchangeRates: Array<Rate>;
};


export type MutationCreateExampleArgs = {
  data: CreateExampleInputType;
};

export type Pagination = {
  __typename?: 'Pagination';
  hitsOnPage: Scalars['Int']['output'];
  hitsPerPage: Scalars['Int']['output'];
  lastUpdateDate: Scalars['DateTime']['output'];
  numberOfHits: Scalars['Int']['output'];
  numberOfPages: Scalars['Int']['output'];
  pageNumber: Scalars['Int']['output'];
};

export type Query = {
  __typename?: 'Query';
  exampleByName: Maybe<Example>;
  getRates: GetRatesResponse;
};


export type QueryExampleByNameArgs = {
  name: Scalars['String']['input'];
};


export type QueryGetRatesArgs = {
  options: GetRatesOptions;
};

export type Rate = {
  __typename?: 'Rate';
  amount: Scalars['Float']['output'];
  code: Scalars['String']['output'];
  country: Scalars['String']['output'];
  createdAtUtc: Scalars['DateTime']['output'];
  currency: Scalars['String']['output'];
  deleteDateUtc: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  rate: Scalars['Float']['output'];
  updatedAtUtc: Maybe<Scalars['DateTime']['output']>;
  version: Scalars['Int']['output'];
};


      export interface PossibleTypesResultData {
        possibleTypes: {
          [key: string]: string[]
        }
      }
      const result: PossibleTypesResultData = {
  "possibleTypes": {}
};
      export default result;
    