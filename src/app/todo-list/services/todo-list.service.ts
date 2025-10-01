import { Injectable, signal } from '@angular/core';
import { TaskInterface } from '../interfaces/task.interface';

@Injectable({
  providedIn: 'root'
})
export class TodoListService {

  private listTaskSignal = signal<TaskInterface[]>(this.getLocaleTasks());
  readonly listTask = this.listTaskSignal.asReadonly();

  constructor() { }

  getLocaleTasks() {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
  }

  saveTasks(tasks: TaskInterface[]) {
    localStorage.setItem('tasks', JSON.stringify([...tasks]))
    this.listTaskSignal.set([...tasks]);
  }

  addTask(task: TaskInterface) {
    this.saveTasks([...this.listTask(), task]);
  }

  deleteTask(index: number) {
    const tasks = this.listTask().filter((_, i) => i !== index);
    this.saveTasks(tasks);
  }

  toggleStateTask(index: number) {
    const tasks = [...this.listTask()];
    tasks[index].state = tasks[index].state === 'pending' ? 'completed' : 'pending';
    this.saveTasks(tasks);
  }

}
