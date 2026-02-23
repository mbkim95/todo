import type {Priority} from "@/app/model/Priority";

export interface Todo {
    id: number;
    title: string;
    priority: Priority;
    dueDate: string | null;
    createdAt: string;
    updatedAt: string;
}
