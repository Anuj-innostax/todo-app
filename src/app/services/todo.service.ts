import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root' // Makes this service available app-wide
})

export class TodoService {
private todos: {text:string, done: boolean}[] = [];

getTodos() {
    const stored = localStorage.getItem('todos');
    this.todos = stored ? JSON.parse(stored) : [];
    return this.todos;
  }

addTodo(todoText: string) {
    this.todos.push({ text: todoText, done: false });
    this.saveTodos();
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
    this.saveTodos();
  }

private saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }  

public saveCurrentTodos(todos: {text:string, done:boolean}[]) {
  this.todos = todos;
  this.saveTodos();
}

}