import type {Priority} from "@/app/domain/entities/Priority.ts";

export interface Task {
    id: string;
    title: string;
    isDone: boolean,
    priority: Priority;
    priorityLabel: string;
    folderTitle: string;
    tagTitles: string[];
    dateText: string;
    isBookmarked: boolean;
}