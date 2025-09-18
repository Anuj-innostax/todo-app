import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TodoService } from '../services/todo.service';
import { DogService } from '../services/dog.service';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.html',  //points to the html file of this todo.ts component
  styleUrl: './todo.css'   ////points to the css file of this todo.ts component
})
export class TodoComponent implements OnInit {

  todos: { text: string, done: boolean }[] = []; //data binding.....same as code that is written above return() in react js....this can be used dinamically insise html file using {{}}
 newTodo: string = '';
 dog: any;

  //constructor(private todoservice: TodoService){}
 todoservice = inject(TodoService);
 dogService= inject(DogService);
  ngOnInit() {
    // Load todos from localStorage on startup
    this.todos = this.todoservice.getTodos();

    // Subscribe to the same global weather data
   this.dogService.dog$.subscribe(data => {
      this.dog = data;
    });

  }

  addTodo() {
  if (this.newTodo.trim()) {
    this.todoservice.addTodo(this.newTodo);
    this.newTodo = '';
    this.todos = this.todoservice.getTodos();
  }
}


  deleteTodo(index: number) {
    this.todoservice.deleteTodo(index);
    this.todos = this.todoservice.getTodos();
  }

  markDone(index: number, event: Event) {
  const checkbox = event.target as HTMLInputElement;
  this.todos[index].done = checkbox.checked;
  this.todoservice.saveCurrentTodos(this.todos);
}

}
