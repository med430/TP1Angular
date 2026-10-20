import {Injectable, inject, signal, WritableSignal, computed, Signal} from '@angular/core';
import {Todo, TodoStatus} from '../model/todo';
import { LoggerService } from '../../services/logger.service';

let n = 1;

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private loggerService = inject(LoggerService);

  private todos: WritableSignal<Todo[]> = signal([]);

  private todosWaiting = computed(() => this.todos().filter((todo) => todo.statut == "waiting"));

  private todosInProgress = computed(() => this.todos().filter((todo) => todo.statut == "in progress"));

  private todosDone = computed(() => this.todos().filter((todo) => todo.statut == "done"));

  /**
   * elle retourne la liste des todos
   *
   * @returns Todo[]
   */
  getTodos(): WritableSignal<Todo[]> {
    return this.todos;
  }

  getTodosWaiting(): Signal<Todo[]> {
    return this.todosWaiting;
  }

  getTodosInProgress(): Signal<Todo[]> {
    return this.todosInProgress;
  }

  getTodosDone(): Signal<Todo[]> {
    return this.todosDone;
  }

  changeTodoStatus(todo: Todo, status: TodoStatus) {
    this.todos.update((todos) => todos.map((t) => (t.id == todo.id ? {...t, statut: status} : t)));
  }

  /**
   *Elle permet d'ajouter un todo
   *
   * @param todo: Todo
   *
   */
  addTodo(todo: Todo): void {
    this.todos.update((todos) => [...todos, {...todo, id: crypto.randomUUID()}]);
  }

  /**
   * Delete le todo s'il existe
   *
   * @param todo: Todo
   * @returns boolean
   */
  deleteTodo(todo: Todo): boolean {
    const index = this.todos().indexOf(todo);

    // Si le todo n'existe pas, on s'arrête tout de suite
    if (index === -1) {
      return false;
    }

    this.todos.update((todos) => todos.filter((t) => t.id !== todo.id));

    return true;
  }

  /**
   * Logger la liste des todos
   */
  logTodos() {
    this.loggerService.logger(this.todos);
  }
}
