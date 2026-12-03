import { Component, computed, inject, signal } from '@angular/core';
import { TaskApi } from '../task-api';
import { Task } from '../task.model';
import { TaskForm } from '../task-form/task-form';
import { TaskItem } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  imports: [TaskForm, TaskItem],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  private api = inject(TaskApi);

  tasks = signal<Task[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  remaining = computed(() => this.tasks().filter((t) => !t.done).length);

  constructor() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set(null);
    this.api.getAll().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les tâches. Le serveur est peut-être indisponible.');
        this.loading.set(false);
      },
    });
  }

  add(title: string) {
    this.error.set(null);
    this.api.create({ title, done: false }).subscribe({
      next: (task) => this.tasks.update((list) => [...list, task]),
      error: () => this.error.set("L'ajout a échoué."),
    });
  }

  toggle(task: Task) {
    this.error.set(null);
    this.api.update(task.id, { title: task.title, done: !task.done }).subscribe({
      next: (updated) =>
        this.tasks.update((list) => list.map((t) => (t.id === updated.id ? updated : t))),
      error: () => this.error.set('La mise à jour a échoué.'),
    });
  }

  remove(task: Task) {
    this.error.set(null);
    this.api.delete(task.id).subscribe({
      next: () => this.tasks.update((list) => list.filter((t) => t.id !== task.id)),
      error: () => this.error.set('La suppression a échoué.'),
    });
  }
}