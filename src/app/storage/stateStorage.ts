import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";
import type {TagEntity} from "@/app/domain/entities/TagEntity.ts";
import type {TaskEntity} from "@/app/domain/entities/TaskEntity.ts";
import {STORAGE_KEY} from "@/app/storage/schema.ts";

export interface StorageStateV1 {
    version: 1;
    folders: Record<string, FolderEntity>,
    tags: Record<string, TagEntity>,
    tasks: Record<string, TaskEntity>,
}

type AnyState = StorageStateV1;

function createDefaultState(): AnyState {
    return {
        version: 1,
        folders: {},
        tags: {},
        tasks: {},
    };
}

function safeParse(raw: string | null): unknown {
    if (!raw) return undefined;
    try {
        return JSON.parse(raw);
    } catch (e) {
        console.error(`parse error: ${e}`);
        return undefined;
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isAnyState(value: unknown): value is AnyState {
    if (!isRecord(value)) return false;
    return value.version === 1
        && isRecord(value.folders)
        && isRecord(value.tags)
        && isRecord(value.tasks);
}

export function loadState(): AnyState {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = safeParse(raw);
    return isAnyState(parsed) ? parsed : createDefaultState();
}

export function saveState(state: StorageStateV1): boolean {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
    } catch (e) {
        console.error("state save failed", e);
        return false;
    }
}
