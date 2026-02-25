import type {TaskEntity} from "@/app/domain/entities/TaskEntity.ts";
import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";
import type {TagEntity} from "@/app/domain/entities/TagEntity.ts";

const KEYS = {
    folders: "todo.folders",
    tags: "todo.tags",
    tasks: "todo.tasks",
} as const;

function loadArray<T>(key: string): T[] {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return [];
        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed as T[] : [];
    } catch (e) {
        console.error(`${key} load failed`, e);
        return [];
    }
}

function saveArray<T>(key: string, value: T[]): boolean {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (e) {
        console.error(`${key} save failed`, e);
        return false;
    }
}

export function loadFolders(): FolderEntity[] {
    return loadArray(KEYS.folders);
}

export function saveFolders(folders: FolderEntity[]): boolean {
    return saveArray(KEYS.folders, folders);
}

export function loadTags(): TagEntity[] {
    return loadArray(KEYS.tags);
}

export function saveTags(tags: TagEntity[]): boolean {
    return saveArray(KEYS.tags, tags);
}

export function loadTask(): TaskEntity[] {
    return loadArray(KEYS.tasks);
}

export function saveTask(tasks: TaskEntity[]): boolean {
    return saveArray(KEYS.tasks, tasks);
}