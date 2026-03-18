import type {Priority} from "./Priority.ts";

export interface TaskEntity {
    id: string,
    title: string,
    isDone: boolean,
    priority: Priority,
    folderId: string,
    tagIds: string[],
    dueDate: string,
    createdAt: number,
    isBookmarked: boolean,
}