import type {FolderEntity} from "../domain/entities/FolderEntity";
import {STORAGE_KEY, StorageState} from "./schema";

const DEFAULT_FOLDER_ID = "default-folder";

export function createDefaultState(): StorageState {
    const defaultFolder: FolderEntity = {
        id: DEFAULT_FOLDER_ID,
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

function getBrowserStorage(): Storage | undefined {
    if (typeof window === "undefined") return undefined;

    const storage = window.localStorage;
    if (
        !storage
        || typeof storage.getItem !== "function"
        || typeof storage.setItem !== "function"
    ) {
        return undefined;
    }

    return storage;
}

export function loadState(): StorageState {
    // NOTE: 현재는 렌더 시점 호출을 방어하기 위해 storage 접근 가능 여부를 먼저 확인한다.
    // 추후 useTaskManager가 useEffect hydration으로 바뀌면 이 함수는 순수 browser-read 역할로 단순화할 수 있다.
    const storage = getBrowserStorage();
    if (!storage) {
        return createDefaultState();
    }

    const raw = storage.getItem(STORAGE_KEY);
    const parsed = safeParse(raw);
    if (isAnyState(parsed)) {
        return parsed;
    }

    const defaultState = createDefaultState();
    saveState(defaultState);
    return defaultState;
}

export function saveState(state: StorageState): boolean {
    const storage = getBrowserStorage();
    if (!storage) {
        return false;
    }

    try {
        storage.setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
    } catch (e) {
        console.error("state save failed", e);
        return false;
    }
}
