//Most constructors are for dependency injection(here we are injecting httpClient dependency).
// Occasionally used for light, synchronous, one-time initialization.
// Anything async or complex → move into a method instead.

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // Makes this service available app-wide
})
export class ApiService {

  private apiUrl = 'https://jsonplaceholder.typicode.com/todos/';

  constructor(private http: HttpClient) {}

  getTodos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
