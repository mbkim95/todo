import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";
import type {TaskEntity} from "@/app/domain/entities/TaskEntity.ts";
import type {Folder} from "@/app/view-models/Folder.ts";

export function folderSelectors(
    folders: FolderEntity[],
    tasks: TaskEntity[],
): Folder[] {
    return folders.map((folder) => ({
        id: folder.id,
        title: folder.title,
        taskCount: tasks.filter((task) => task.folderId === folder.id).length,
    }));
}