// import { NgModule } from '@angular/core';
// import { Routes, RouterModule } from '@angular/router';
// import { HomeComponent } from './home/home';
// import { TodoComponent } from './todo/todo';

// export const routes: Routes = [
//   { path: '', component: HomeComponent },  // default route → Home
//   { path: 'todo', component: TodoComponent } // /todo route → Todo page
// ];


// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule]
// })
// export class AppRoutingModule {}

import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { TodoComponent } from './todo/todo';
import { FormComponent } from './form/form';
import { ParentComponent } from './parent/parent';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'todo', component: TodoComponent },
  { path: 'parent', component: ParentComponent}
];
