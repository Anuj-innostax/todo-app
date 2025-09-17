import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root' // Makes this service available app-wide
})

export class TodoService {
private todos: string[]=JSON.parse(localStorage.getItem('todos') || '[]');

getTodos(): string[]{
    return this.todos;
}

addTodo(todo: string){
    if (todo.trim()) {
      this.todos.push(todo.trim());
      this.saveTodos();
    }
}
deleteTodo(index: number) {
    this.todos.splice(index, 1);
    this.saveTodos();
  }
private saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }  
}