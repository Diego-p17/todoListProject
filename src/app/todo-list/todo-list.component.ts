
import { Component, computed, inject } from '@angular/core';
import { FormTaskComponent } from './components/form-task/form-task.component';
import { TableTasksComponent } from './components/table-tasks/table-tasks.component';
import { TaskInterface } from './interfaces/task.interface';
import { TodoListService } from './services/todo-list.service';

const COMPONENTS = [
  FormTaskComponent,
  TableTasksComponent
]


@Component({
  selector: 'app-todo-list',
  imports: [
    ...COMPONENTS
  ],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {

  private todoListService: TodoListService = inject(TodoListService);
  listTasks = this.todoListService.listTask;

  pendingTasks = computed(() => {
    return this.listTasks().filter(t => t.state === 'pending').length;
  });

  completedTasks = computed(() => {
    return this.listTasks().filter(t => t.state === 'completed').length;
  });



  addTaskEvent(task: TaskInterface) {

    const isExistTask = this.listTasks().some(t => t.name.toLowerCase() === task.name.toLowerCase());
    if (isExistTask) {
      alert('Task already exists');
      return;
    }

    this.todoListService.addTask(task);
  }


  deleteTask(index: number) {
    this.todoListService.deleteTask(index);
  }

  toggleState(index: number) {
    this.todoListService.toggleStateTask(index);
  }


}
