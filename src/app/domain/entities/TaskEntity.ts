import type {Priority} from "@/app/domain/entities/Priority.ts";

export interface TaskEntity {
    id: string,
    title: string,
    isDone: boolean,
    priority: Priority,
    folderId: string,
    tagIds: string[],
    date: string
    isBookmarked: boolean
}