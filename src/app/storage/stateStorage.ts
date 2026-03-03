import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";
import {STORAGE_KEY, type StorageState} from "@/app/storage/schema.ts";
import {generateUUID} from "@/app/hooks/utils.ts";

function createDefaultState(): StorageState {
    const defaultFolder: FolderEntity = {
        id: generateUUID(),
        title: '기본',
        taskIds: [],
        canRemove: false,
    }

    return {
        version: 1,
        folders: {[defaultFolder.id]: defaultFolder},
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

function isAnyState(value: unknown): value is StorageState {
    if (!isRecord(value)) return false;
    return value.version === 1
        && isRecord(value.folders)
        && isRecord(value.tags)
        && isRecord(value.tasks);
}

export function loadState(): StorageState {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = safeParse(raw);
    if (isAnyState(parsed)) {
        return parsed;
    }

    const defaultState = createDefaultState();
    saveState(defaultState);
    return defaultState;
}

export function saveState(state: StorageState): boolean {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
    } catch (e) {
        console.error("state save failed", e);
        return false;
    }
}