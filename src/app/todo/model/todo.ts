export type TodoStatus = 'waiting' | 'in progress' | 'done';

export class Todo {
  constructor(public id = '', public name = '', public content = '', public statut: TodoStatus = 'waiting') {}
}
