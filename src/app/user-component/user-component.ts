import { Component, computed, EventEmitter, input, Input, Output, output } from '@angular/core'; 

//input -> input signal function
//Input -> decorator

import { User } from './user.model';
import { Card } from "../shared/card/card";

@Component({
  selector: 'app-user-component',
  imports: [Card],
  templateUrl: './user-component.html',
  styleUrl: './user-component.css'
})


export class UserComponent {
  
  @Input({required: true}) user!: User
  @Input({required: true}) selected!: boolean

  @Output() select = new EventEmitter<string>() // type <srting> is optional and added for extra type safety


  get imagePath(){
    return "assets/users/"+this.user.avatar
  }
  onSelectUser(){
    this.select.emit(this.user.id)
  }
}
