export interface Rate {
  id: string;
  country: string;
  currency: string;
  code: string;
  amount: number;
  rate: number;
}

export interface Pagination {
  numberOfHits: number;
  pageNumber: number;
  hitsPerPage: number;
  numberOfPages: number;
  hitsOnPage: number;
  lastUpdateDate: string;
} 