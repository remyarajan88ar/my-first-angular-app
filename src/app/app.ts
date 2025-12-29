import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppHeader } from "./app-header/app-header";
import { AppFooter } from "./app-footer/app-footer";
import { UserComponent } from "./user-component/user-component";
import { DUMMY_USERS } from './dummy-users';
import { TaskComponent } from "./task-component/task-component";


@Component({
  selector: 'app-root',
  imports: [AppHeader, UserComponent, TaskComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-first-angular-app');
  users = DUMMY_USERS

  selectedUserId?: string;

  get selectedUser(){
    return this.users.find((user) => user.id === this.selectedUserId)
  }


  onSelectUser(id: string){
    console.log("Selected user id: "+id)
    this.selectedUserId = id
  }

  onSelectName(name: string){
    console.log("Selected user name: "+ name)
  }
}
