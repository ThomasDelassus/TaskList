import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../environments/environment';
import { Task, TaskRequest } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskApi {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/tasks`;

  getAll() {
    return this.http.get<Task[]>(this.url);
  }

  create(request: TaskRequest) {
    return this.http.post<Task>(this.url, request);
  }

  update(id: number, request: TaskRequest) {
    return this.http.put<Task>(`${this.url}/${id}`, request);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}