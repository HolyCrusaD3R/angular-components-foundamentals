import { Component, inject, signal } from '@angular/core';
import { TaskComponent } from '../task/task';
import { RouterLink } from '@angular/router';

import { Task } from '../interface/task';
import { TaskService } from '../task-service';

@Component({
  selector: 'app-all-tasks',
  imports: [TaskComponent, RouterLink],
  templateUrl: './all-tasks.html',
  styleUrl: './all-tasks.css',
})
export class AllTasks {
  private taskService = inject(TaskService);
  tasks = this.taskService.allTasks;
}
