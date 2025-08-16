import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TaskComponent } from '../task/task';
import { Task } from '../interface/task';
import { TaskService } from '../task-service';

@Component({
  selector: 'app-single-task',
  standalone: true,
  imports: [RouterLink, TaskComponent],
  template: `
    @if (task()) {
    <div class="single-task">
      <h2>Task Details</h2>

      <app-task [task]="task()" (click)="flipPriority()" />
      <button (click)="deleteTask()">Delete This Task</button>
    </div>
    } @else {
    <h2>Task not found</h2>
    }
    <button [routerLink]="'/'">Back to All Tasks</button>
  `,
})
export class SingleTask implements OnInit {
  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);
  private taskId = signal<number | null>(null);
  task = computed(() => {
    const id = this.taskId();
    return id !== null ? this.taskService.getTaskById(id) : undefined;
  });

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.taskId.set(id);
  }

  flipPriority(): void {
    const id = this.taskId();
    if (id !== null) {
      this.taskService.flipPriority(id);
    }
  }

  deleteTask() {
    const id = this.taskId();
    if (id !== null) {
      this.taskService.deleteTask(id);
    }
  }
}
