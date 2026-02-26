import type {TaskEntity} from "@/app/domain/entities/TaskEntity.ts";
import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";
import type {TagEntity} from "@/app/domain/entities/TagEntity.ts";
import type {Task} from "@/app/ui/models/Task.ts";
import {PRIORITY_LABEL} from "@/app/domain/entities/Priority.ts";

export function toTask(
    entity: TaskEntity,
    foldersById: Record<string, FolderEntity>,
    tagsById: Record<string, TagEntity>,
    formatDate: (iso: string) => string
): Task {
    const folderTitle = foldersById[entity.folderId]?.title ?? "Unknown Folder"
    const tagTitles = entity.tagIds
        .map(id => tagsById[id]?.title)
        .filter((v): v is string => Boolean(v));

    return {
        id: entity.id,
        title: entity.title,
        isDone: entity.isDone,
        priority: entity.priority,
        priorityLabel: PRIORITY_LABEL[entity.priority],
        folderTitle: folderTitle,
        tagTitles: tagTitles,
        dueDate: new Date(entity.dueDate).valueOf(),
        dateText: formatDate(entity.dueDate),
        createdAt: entity.createdAt,
        isBookmarked: entity.isBookmarked,
    }
}