import { Component, output } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  added = output<string>();

  title = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.maxLength(255)],
  });

  onSubmit(event: Event) {
    event.preventDefault();
    const value = this.title.value.trim();
    if (!value) return;
    this.added.emit(value);
    this.title.reset();
  }
}