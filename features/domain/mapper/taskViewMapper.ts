import type {TaskEntity} from "../entities/TaskEntity";
import type {FolderEntity} from "../entities/FolderEntity";
import type {TagEntity} from "../entities/TagEntity";
import type {Task} from "../../ui/models/Task";
import {PRIORITY_LABEL} from "../entities/Priority";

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
        folderId: entity.folderId,
        folderTitle: folderTitle,
        tagTitles: tagTitles,
        dueDate: new Date(entity.dueDate).valueOf(),
        dateText: formatDate(entity.dueDate),
        createdAt: entity.createdAt,
        isBookmarked: entity.isBookmarked,
    }
}