import { Injectable, signal } from '@angular/core';
import { Task } from './interface/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks = signal<Task[]>([
    { description: 'Buy Groceries', priority: 'High', id: 0 },
    { description: 'Buy a Bicycle', priority: 'High', id: 1 },
    { description: 'Fix the Computer', priority: 'Low', id: 2 },
    { description: 'Attend a Party', priority: 'High', id: 3 },
    { description: 'Study for Exams', priority: 'Low', id: 4 },
    { description: 'Feed the Dog', priority: 'High', id: 5 },
  ]);

  public readonly allTasks = this.tasks.asReadonly();

  getTaskById(id: number): Task | undefined {
    return this.tasks().find((t) => t.id === id);
  }

  flipPriority(id: number): void {
    this.tasks.update((tasks) =>
      tasks.map((t) => {
        if (t.id !== id) return t;

        return {
          ...t,
          priority: t.priority === 'High' ? 'Low' : 'High',
        };
      })
    );
  }

  deleteTask(id: number): void {
    this.tasks.update((tasks) => tasks.filter((t) => t.id !== id));
  }

  addTask(description: string, priority: 'High' | 'Low') {
    const newId = Math.max(...this.tasks().map((t) => t.id)) + 1;
    this.tasks.update((tasks) => [
      ...tasks,
      { description, priority, id: newId },
    ]);
  }
}
