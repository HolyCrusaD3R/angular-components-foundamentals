import { Routes } from '@angular/router';
import { AllTasks } from './all-tasks/all-tasks';
import { SingleTask } from './single-task/single-task';
import { AddTask } from './add-task/add-task';

export const routes: Routes = [
  {
    path: '',
    title: 'Home',
    component: AllTasks,
  },
  {
    path: 'addtask',
    title: 'Add Task',
    component: AddTask,
  },
  {
    path: 'task/:id',
    title: 'Task Details',
    component: SingleTask,
  },
];
