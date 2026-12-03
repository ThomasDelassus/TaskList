import { Component, input, output } from '@angular/core';
import { Task } from '../task.model';

@Component({
  selector: 'li[app-task-item]',
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem {
  task = input.required<Task>();
  toggled = output<void>();
  removed = output<void>();
}