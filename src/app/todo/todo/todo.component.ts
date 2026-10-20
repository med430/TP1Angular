import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import {Todo, TodoStatus} from '../model/todo';
import { TodoService } from '../service/todo.service';
import { FormsModule } from '@angular/forms';
import {Color} from "chart.js";
import {CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup} from "@angular/cdk/drag-drop";

@Component({
    selector: 'app-todo',
    templateUrl: './todo.component.html',
    styleUrls: ['./todo.component.css'],
    providers: [TodoService],
    changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, CdkDropList, CdkDrag, CdkDropListGroup]
})
export class TodoComponent {
  private todoService = inject(TodoService);

  get todos() {
    return this.todoService.getTodos();
  }

  get todosWaiting() {
    return this.todoService.getTodosWaiting();
  }

  get todosInProgress() {
    return this.todoService.getTodosInProgress();
  }

  get todosDone() {
    return this.todoService.getTodosDone();
  }

  todo = new Todo();
  columns: Column[] | undefined = [
    new Column('waiting', 'Waiting', 'secondary'),
    new Column('in progress', 'In progress Todos', 'warning'),
    new Column('done', 'Done Todos', 'success'),
  ];

  addTodo() {
    this.todoService.addTodo(this.todo);
    this.todo = new Todo();
  }

  deleteTodo(todo: Todo) {
    this.todoService.deleteTodo(todo);
  }

  onDrop(event: CdkDragDrop<TodoStatus>) {
    const todo = event.item.data;
    const newStatus = event.container.data;
    if (todo.statut !== newStatus) {
      this.todoService.changeTodoStatus(todo, newStatus);
    }
  }
}

class Column {
  constructor(public status: TodoStatus = 'waiting', public name: string = 'Waiting', public priority: string = 'danger') {
  }
}
