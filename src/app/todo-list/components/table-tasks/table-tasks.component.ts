import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskInterface } from '../../interfaces/task.interface';

@Component({
  selector: 'app-table-tasks',
  imports: [],
  templateUrl: './table-tasks.component.html',
  styleUrl: './table-tasks.component.css'
})
export class TableTasksComponent {

  @Input() todoList: TaskInterface[] = [];

  @Output() toggleStateEvent = new EventEmitter<number>();
  @Output() deleteTaskEvent = new EventEmitter<number>();

}
