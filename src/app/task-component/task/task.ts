import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { TaskData } from './task.model';
import { Card } from "../../shared/card/card";
import { DatePipe } from '@angular/common';
import { TaskService } from '../task-service';

@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class Task {
  @Input() task!: TaskData

  taskService = inject(TaskService)

  onComplete(){
    this.taskService.removeTask(this.task.id)
  }

}
