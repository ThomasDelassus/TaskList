import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

interface Task {
  id?: number;
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  template: `
    <h1>Mes tâches</h1>

    <form (submit)="add($event, input)">
      <input #input placeholder="Nouvelle tâche" />
      <button type="submit">Ajouter</button>
    </form>

    <ul>
      @for (task of tasks(); track task.id) {
        <li>
          <input type="checkbox" [checked]="task.done" (change)="toggle(task)" />
          <span [style.text-decoration]="task.done ? 'line-through' : 'none'">
            {{ task.title }}
          </span>
          <button (click)="remove(task)">Supprimer</button>
        </li>
      } @empty {
        <li>Aucune tâche</li>
      }
    </ul>
  `,
})
export class App {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/tasks`;

  tasks = signal<Task[]>([]);

  constructor() {
    this.load();
  }

  load() {
    this.http.get<Task[]>(this.url).subscribe((t) => this.tasks.set(t));
  }

  add(event: Event, input: HTMLInputElement) {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    this.http.post<Task>(this.url, { title, done: false }).subscribe(() => {
      input.value = '';
      this.load();
    });
  }

  toggle(task: Task) {
    this.http
      .put<Task>(`${this.url}/${task.id}`, { ...task, done: !task.done })
      .subscribe(() => this.load());
  }

  remove(task: Task) {
    this.http.delete(`${this.url}/${task.id}`).subscribe(() => this.load());
  }
}