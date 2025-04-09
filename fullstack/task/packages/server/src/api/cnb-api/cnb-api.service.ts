import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class CNBApiServiceClient {
  private readonly logger = new Logger(CNBApiServiceClient.name);

  constructor(private httpService: HttpService) {
    this.setupInterceptors();
  }

  get<T>(url: string, config?: AxiosRequestConfig): Observable<AxiosResponse<T>> {
    return this.httpService.get<T>(url, config)
      .pipe(
        catchError(error => this.handleError(error))
      );
  }

  private setupInterceptors(): void {
    this.httpService.axiosRef.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: AxiosError) => {
        if (error.response) {
          this.logger.error(
            `CNB API error: ${error.response.status} - ${JSON.stringify(error.response.data)}`,
            error.stack
          );
        } else if (error.request) {
          this.logger.error(
            `CNB API error: No response received - ${error.message}`,
            error.stack
          );
        } else {
          this.logger.error(
            `CNB API error: Request setup failed - ${error.message}`,
            error.stack
          );
        }

        const enhancedError = error as AxiosError & { isApiError: boolean; timestamp: string };
        enhancedError.isApiError = true;
        enhancedError.timestamp = new Date().toISOString();

        return Promise.reject(enhancedError);
      }
    );
  }

  private handleError(error: AxiosError): Observable<never> {
    return throwError(() => error);
  }
}