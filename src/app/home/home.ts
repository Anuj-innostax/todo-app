import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { DogService } from '../services/dog.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CommonModule], //  Add 
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  todos: any[] = [];
  dog: any;

//   constructor(private http: HttpClient) {} //the constructor is usually used for dependency injection. A private property named http will be created inside the class.It can only be accessed inside the class (this.http).
// //HttpClient is the type of the property. It tells Angular what dependency to inject. Angular automatically injects an instance of HttpClient into this component. you can now call HttpClient methods using: this.http.get(url)  , this.http.post(url, body), this.http.put(url, body)
//   ngOnInit() {
//     this.http.get<any[]>('https://jsonplaceholder.typicode.com/todos/')
//       .subscribe({
//         next: (data) => {
//           this.todos = data.slice(0, 10);
//         },
//         error: (err) => {
//           console.error('API error:', err);
//         }
//       });
//   }
// }

constructor(
  private dogService: DogService, //inject service
  private todoService: ApiService
) {}

  ngOnInit() {
    this.todoService.getTodos().subscribe({
      next: (data) => this.todos = data.slice(0, 10),
      error: (err) => console.error('API error:', err)
    });


    this.dogService.dog$.subscribe(data => {
      this.dog = data;
    });
  }

  loadDog() {
    this.dogService.fetchDog().subscribe();
  }
}


//Angular’s HttpClient.get() returns an Observable (Observable<any[]>), not a Promise.Observables are lazy, meaning they don’t execute until someone subscribes. Observables benefits are ->streaming, operators, cancellation
//.subscribe()->start this request and let me handle the response or errors.
//next: is called whenever the Observable emits a value

