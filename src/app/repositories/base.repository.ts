import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export abstract class BaseRepository {
  protected baseUrl = 'http://localhost:3000/api';

  constructor(protected http: HttpClient) {}

  protected handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'An unexpected error occurred';
    if (error.status === 0) {
      message = 'Cannot connect to the API server. Make sure it is running on port 3000.';
    } else if (error.error?.message) {
      message = error.error.message;
    } else {
      message = `Server error ${error.status}: ${error.statusText}`;
    }
    return throwError(() => new Error(message));
  }
}
