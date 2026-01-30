import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ScreenshotRequest, ScreenshotResponse } from '../models/screenShotModels';

@Injectable({
  providedIn: 'root'
})
export class ScreenShotService {

  restApiUrl: string = 'https://localhost:44319/api/ScreenShot/';

  constructor(private readonly http: HttpClient) { }

  //test API call
  getResponseFromApi(): Observable<any> {
    return this.http.get(`${this.restApiUrl}get`, { responseType: 'text' })
      .pipe(
        catchError((error) => {
          return throwError(() => new Error('Failed to fetch data from API'));
        }
        ))
  }

  captureScreenShot(htmlContent: string, cssContent: string, selector?: string): Observable<ScreenshotResponse> {
    const request: ScreenshotRequest = {
      htmlContent: htmlContent,
      cssContent: cssContent,
      selector: selector
    }

    return this.http.post<ScreenshotResponse>(`${this.restApiUrl}capture`, request)
      .pipe(
        catchError((error) => {
          console.error('Error in captureScreenShot:', error);
          return throwError(() => new Error('Failed to capture screenshot'));
        })
      )
  }
}
