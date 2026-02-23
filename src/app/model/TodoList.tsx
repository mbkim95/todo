import type {Todo} from "@/app/model/Todo.tsx";

export interface TodoList {
    overDue: Todo[],
    today: Todo[],
    later: Todo[],
}
