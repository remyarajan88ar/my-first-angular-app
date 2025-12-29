import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { NewTask } from '../task/task.model';
import { TaskService } from '../task-service';

@Component({
  selector: 'app-add-task',
  imports: [FormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css'
})
export class AddTask {
  @Input() name?: string
  @Input() userId!: string
  @Output() cancel = new EventEmitter<void>()
  //@Output() add = new EventEmitter<NewTask>()

  taskService = inject(TaskService)

  enteredTitle = ''
  enteredSummary = ''
  enteredDate = ''

  onCancel(){
    this.cancel.emit()
  }

  onSubmit(){
   let task: NewTask = {
      title: this.enteredTitle,
      summary: this.enteredSummary,
      date: this.enteredDate
    }
    this.taskService.addNewTask(task,this.userId)

    this.cancel.emit()
  }
}
