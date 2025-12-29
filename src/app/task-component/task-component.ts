import { Component, Input } from '@angular/core';
import { Task } from "./task/task";
import { AddTask } from "./add-task/add-task";
import { NewTask } from './task/task.model';
import { TaskService } from './task-service';

@Component({
  selector: 'app-task-component',
  imports: [Task, AddTask],
  templateUrl: './task-component.html',
  styleUrl: './task-component.css'
})
export class TaskComponent {
  @Input() name?: string
  @Input() userId!: string

  addTask: boolean = false

  constructor(private taskService: TaskService){}

  get selectedUserTasks() {
    return this.taskService.getUserTasks(this.userId)
  }

  onAddTask(){
    this.addTask = true
  }

  onCancelAddTask(){
    this.addTask = false
  }


}
