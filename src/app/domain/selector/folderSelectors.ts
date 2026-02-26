import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";
import type {TaskEntity} from "@/app/domain/entities/TaskEntity.ts";
import type {Folder} from "@/app/ui/models/Folder.ts";

export function folderSelectors(
    foldersById: Record<string, FolderEntity>,
    tasksById: Record<string, TaskEntity>,
): Folder[] {
    const counts: Record<string, number> = {};
    for (const t of Object.values(tasksById)) {
        counts[t.folderId] = (counts[t.folderId] ?? 0) + 1;
    }

    return Object.values(foldersById).map(f => ({
        id: f.id,
        title: f.title,
        taskCount: counts[f.id] ?? 0,
        canRemove: f.canRemove,
    }));
}