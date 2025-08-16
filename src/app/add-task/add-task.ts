import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../task-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-task',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {
  private taskService = inject(TaskService);
  private router = inject(Router);
  taskForm = new FormGroup({
    description: new FormControl<string>('', {
      nonNullable: true,
      validators: Validators.required,
    }),
    priority: new FormControl<'High' | 'Low'>('High', {
      nonNullable: true,
      validators: Validators.required,
    }),
  });

  handleSubmit() {
    const formValue = this.taskForm.getRawValue();
    this.taskService.addTask(formValue.description, formValue.priority);
    this.router.navigate(['/']);
  }
}
