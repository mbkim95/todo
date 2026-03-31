import type {Priority} from "../../domain/entities/Priority";

export interface Task {
    id: string;
    title: string;
    isDone: boolean,
    priority: Priority;
    priorityLabel: string;
    folderId: string;
    folderTitle: string;
    tagTitles: string[];
    dueDate: number,
    dateText: string;
    createdAt: number,
    isBookmarked: boolean;
}