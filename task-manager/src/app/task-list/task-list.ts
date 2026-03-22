import { CommonModule } from '@angular/common';
import { Input, Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})


export class TaskList {

@Input() tasks: any[] = [];
@Output() taskCompleted = new EventEmitter<number>();
@Output() taskDeleted = new EventEmitter<number>();
markCompleted(taskId:number){
  console.log("Clicked task: ", taskId);
  this.taskCompleted.emit(taskId);
}

deleteTask(taskId: number){
  this.taskDeleted.emit(taskId);
}
}
