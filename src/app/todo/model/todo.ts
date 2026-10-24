export const TODO_STATUSES = ['waiting', 'in progress', 'done'] as const;

export type TodoStatus = (typeof TODO_STATUSES)[number];

export interface Todo {
  id: string;
  name: string;
  content: string;
  status: TodoStatus;
}

export const TODO_COLUMNS = [
  { status: 'waiting', title: 'Waiting', cssClass: 'alert-secondary' },
  {
    status: 'in progress',
    title: 'In Progress Todos',
    cssClass: 'alert-warning',
  },
  { status: 'done', title: 'Done Todos', cssClass: 'alert-success' },
] as const;
