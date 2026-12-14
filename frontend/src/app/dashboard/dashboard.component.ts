import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Task, TaskPriority, TaskRequest, TaskStatus } from '../models/task.model';
import { TaskService } from '../services/task.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class DashboardComponent implements OnInit {
  tasks: Task[] = [];
  loading = false;
  errorMessage = '';

  // Filters
  searchQuery = '';
  selectedStatus: TaskStatus | '' = '';
  selectedPriority: TaskPriority | '' = '';

  // Modal state
  showModal = false;
  isEditing = false;
  editingTaskId: number | null = null;
  formTask: TaskRequest = this.createEmptyForm();
  formError = '';

  // Delete confirmation state
  taskToDelete: Task | null = null;

  readonly statuses: { value: TaskStatus; label: string }[] = [
    { value: 'TODO', label: 'To Do' },
    { value: 'IN_PROGRESS', label: 'In Progress' },
    { value: 'DONE', label: 'Done' }
  ];

  readonly priorities: { value: TaskPriority; label: string }[] = [
    { value: 'LOW', label: 'Low' },
    { value: 'MEDIUM', label: 'Medium' },
    { value: 'HIGH', label: 'High' }
  ];

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private router: Router
  ) {}

  get userName(): string {
    return this.authService.userName;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.errorMessage = '';
    this.taskService
      .getTasks(this.selectedStatus, this.selectedPriority, this.searchQuery)
      .subscribe({
        next: (tasks) => {
          this.tasks = tasks;
          this.loading = false;
        },
        error: () => {
          this.errorMessage = 'Failed to load tasks. Please ensure the backend server is running on http://localhost:8081.';
          this.loading = false;
        }
      });
  }

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasks.filter((t) => t.status === status);
  }

  onFilterChange(): void {
    this.loadTasks();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedStatus = '';
    this.selectedPriority = '';
    this.loadTasks();
  }

  openCreateModal(): void {
    this.isEditing = false;
    this.editingTaskId = null;
    this.formTask = this.createEmptyForm();
    this.formError = '';
    this.showModal = true;
  }

  openEditModal(task: Task): void {
    this.isEditing = true;
    this.editingTaskId = task.id;
    this.formTask = {
      title: task.title,
      description: task.description ?? '',
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ?? ''
    };
    this.formError = '';
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.formError = '';
  }

  saveTask(): void {
    if (!this.formTask.title || !this.formTask.title.trim()) {
      this.formError = 'Title is required.';
      return;
    }

    const payload: TaskRequest = {
      title: this.formTask.title.trim(),
      description: this.formTask.description?.trim() || null,
      status: this.formTask.status,
      priority: this.formTask.priority,
      dueDate: this.formTask.dueDate || null
    };

    if (this.isEditing && this.editingTaskId !== null) {
      this.taskService.updateTask(this.editingTaskId, payload).subscribe({
        next: () => {
          this.closeModal();
          this.loadTasks();
        },
        error: () => {
          this.formError = 'Failed to update task. Please check your input.';
        }
      });
    } else {
      this.taskService.createTask(payload).subscribe({
        next: () => {
          this.closeModal();
          this.loadTasks();
        },
        error: () => {
          this.formError = 'Failed to create task. Please check your input.';
        }
      });
    }
  }

  changeStatus(task: Task, newStatus: TaskStatus): void {
    if (task.status === newStatus) {
      return;
    }
    this.taskService.updateTaskStatus(task.id, newStatus).subscribe({
      next: (updated) => {
        const idx = this.tasks.findIndex((t) => t.id === updated.id);
        if (idx !== -1) {
          this.tasks[idx] = updated;
        }
      },
      error: () => {
        this.errorMessage = 'Failed to update task status.';
      }
    });
  }

  confirmDelete(task: Task): void {
    this.taskToDelete = task;
  }

  cancelDelete(): void {
    this.taskToDelete = null;
  }

  deleteTask(): void {
    if (!this.taskToDelete) {
      return;
    }
    const id = this.taskToDelete.id;
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((t) => t.id !== id);
        this.taskToDelete = null;
      },
      error: () => {
        this.errorMessage = 'Failed to delete task.';
        this.taskToDelete = null;
      }
    });
  }

  getPriorityClass(priority: TaskPriority): string {
    switch (priority) {
      case 'HIGH':
        return 'badge-high';
      case 'MEDIUM':
        return 'badge-medium';
      case 'LOW':
        return 'badge-low';
    }
  }

  private createEmptyForm(): TaskRequest {
    return {
      title: '',
      description: '',
      status: 'TODO',
      priority: 'MEDIUM',
      dueDate: ''
    };
  }
}
