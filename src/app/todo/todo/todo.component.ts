import {
  Component,
  ChangeDetectionStrategy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoStatus } from '../model/todo';
import { TodoService } from '../service/todo.service';

const COLUMNS = [
  { status: 'waiting', title: 'Waiting', cssClass: 'alert-secondary' },
  {
    status: 'in progress',
    title: 'In Progress Todos',
    cssClass: 'alert-warning',
  },
  { status: 'done', title: 'Done Todos', cssClass: 'alert-success' },
] as const;

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
})
export class TodoComponent {
  private todoService = inject(TodoService);

  protected readonly groups = this.todoService.todosByStatus;
  protected readonly columns = COLUMNS;

  protected name = signal('');
  protected content = signal('');
  protected canAdd = computed(
    () => !!this.name().trim() && !!this.content().trim(),
  );

  addTodo(): void {
    if (!this.canAdd()) return;
    this.todoService.addTodo(this.name(), this.content());
    this.name.set('');
    this.content.set('');
  }

  move(id: string, status: TodoStatus): void {
    this.todoService.changeStatus(id, status);
  }

  deleteTodo(id: string): void {
    this.todoService.deleteTodo(id);
  }
}
