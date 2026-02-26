import type {TaskEntity} from "@/app/domain/entities/TaskEntity.ts";
import type {Task} from "@/app/ui/models/Task.ts";
import type {TagEntity} from "@/app/domain/entities/TagEntity.ts";
import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";
import {PRIORITY_LABEL} from "@/app/domain/entities/Priority.ts";

const toMap = <T extends { id: string }>(items: T[]) => Object.fromEntries(items.map(item => [item.id, item]));

export function taskSelectors(
    folders: FolderEntity[],
    tags: TagEntity[],
    tasks: TaskEntity[],
): Task[] {
    const folderById = toMap(folders);
    const tagById = toMap(tags);

    return tasks.map((task) => ({
        id: task.id,
        title: task.title,
        isDone: task.isDone,
        priority: task.priority,
        priorityLabel: PRIORITY_LABEL[task.priority],
        folderTitle: folderById[task.folderId]?.title ?? "미분류",
        tagTitles: task.tagIds.map((id) => tagById[id]?.title),
        dueDate: new Date(task.dueDate).valueOf(),
        dateText: task.dueDate,
        createdAt: task.createdAt,
        isBookmarked: task.isBookmarked,
    }));
}

export function selectTaskEntitiesByFolderId(folderId: string, tasks: TaskEntity[]): TaskEntity[] {
    return tasks.filter((task) => task.folderId === folderId);
}

export function selectTaskEntitiesByTagId(tagId: string, tasks: TaskEntity[]): TaskEntity[] {
    // TODO: 성능 개선 필요. O(n*m) 으로 동작함
    return tasks.filter((task) => task.tagIds.includes(tagId))
}

export function selectBookmarkedTaskEntities(tasks: TaskEntity[]): TaskEntity[] {
    return tasks.filter((task) => task.isBookmarked);
}