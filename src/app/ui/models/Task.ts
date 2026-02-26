import type {Priority} from "@/app/domain/entities/Priority.ts";

export interface Task {
    id: string;
    title: string;
    isDone: boolean,
    priority: Priority;
    priorityLabel: string;
    folderTitle: string;
    tagTitles: string[];
    dueDate: number,
    dateText: string;
    createdAt: number,
    isBookmarked: boolean;
}