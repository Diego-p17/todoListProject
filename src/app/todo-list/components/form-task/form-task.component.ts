import { Length } from './../../../../../node_modules/lightningcss/node/ast.d';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskInterface } from '../../interfaces/task.interface';

@Component({
  selector: 'app-form-task',
  imports: [ReactiveFormsModule],
  templateUrl: './form-task.component.html',
  styleUrl: './form-task.component.css'
})
export class FormTaskComponent {

  @Output() newTaskEvent = new EventEmitter<TaskInterface>();

  form: FormGroup;
  forBuilder: FormBuilder = inject(FormBuilder);

  constructor() {
    this.form = this.forBuilder.group({
      name: ['', Validators.required]
    });
  }


  onSubmit() {
    const formValue = this.form.getRawValue();
    if (formValue.name.trim() === '' || formValue.name.length < 3) {
      return;
    }
    this.newTaskEvent.emit({ name: formValue.name, state: 'pending' });
  }
}
