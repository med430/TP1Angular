import { Injectable, computed, inject, signal } from '@angular/core';
import { TODO_STATUSES, Todo, TodoStatus } from '../model/todo';
import { LoggerService } from '../../services/logger.service';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private loggerService = inject(LoggerService);

  private readonly _todos = signal<Todo[]>([]);
  readonly todos = this._todos.asReadonly();

  readonly todosByStatus = computed(
    () =>
      Object.fromEntries(
        TODO_STATUSES.map((status) => [
          status,
          this._todos().filter((todo) => todo.status === status),
        ]),
      ) as Record<TodoStatus, Todo[]>,
  );

  addTodo(name: string, content: string): void {
    const todo: Todo = {
      id: crypto.randomUUID(),
      name,
      content,
      status: 'waiting',
    };
    this._todos.update((todos) => [...todos, todo]);
  }

  changeStatus(id: string, status: TodoStatus): void {
    this._todos.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, status } : todo)),
    );
  }

  deleteTodo(id: string): void {
    this._todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  logTodos(): void {
    this.loggerService.logger(this._todos());
  }
}
