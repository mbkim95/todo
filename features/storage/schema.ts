import type {FolderEntity} from "../domain/entities/FolderEntity.ts";
import type {TagEntity} from "../domain/entities/TagEntity.ts";
import type {TaskEntity} from "../domain/entities/TaskEntity.ts";

export interface StorageState {
    folders: Record<string, FolderEntity>;
    tags: Record<string, TagEntity>;
    tasks: Record<string, TaskEntity>;
    version: 1;
}

export const STORAGE_KEY = "todo.state";
export const STORAGE_VERSION = 1 as const;