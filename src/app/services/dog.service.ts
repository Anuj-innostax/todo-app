import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DogService {
  private apiUrl = 'https://dog.ceo/api/breeds/image/random';

  // BehaviorSubject will hold the latest dog image(always holds the latest value and immediately gives it to new subscribers.)
  private dogSubject = new BehaviorSubject<any>(null);
  dog$ = this.dogSubject.asObservable();  // expose as observable......asObservable() turns the BehaviorSubject into a plain Observable.

  constructor(private http: HttpClient) {}

  // Call API and update the subject
  fetchDog(): Observable<any> {
    return this.http.get(this.apiUrl).pipe(
      tap(data => this.dogSubject.next(data))
    );
  }
}

//dogSubject = private "data store" (the source of truth, can be updated by the service).

//dog$ = public "data stream" (read-only for components, they can only subscribe).
