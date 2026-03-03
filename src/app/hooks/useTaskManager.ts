import type {StorageState} from "@/app/storage/schema.ts";
import {useEffect, useMemo, useState} from "react";
import {toTask} from "@/app/domain/mapper/taskViewMapper.ts";
import {folderSelectors} from "@/app/domain/selector/folderSelectors.ts";
import {tagSelectors} from "@/app/domain/selector/tagSelectors.ts";
import {loadState, saveState} from "@/app/storage/stateStorage.ts";
import type {Task} from "@/app/ui/models/Task.ts";
import {formatDateText, generateUUID} from "@/app/hooks/utils.ts";
import type {TaskEntity} from "@/app/domain/entities/TaskEntity.ts";
import type {Priority} from "@/app/domain/entities/Priority.ts";
import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";

export interface CreateTaskInput {
    title: string;
    folderId: string;
    tagIds?: string[];
    priority: Priority;
    dueDate: string;
}

export function useTaskManager() {
    const [state, setState] = useState<StorageState>(loadState);

    useEffect(() => {
        saveState(state)
    }, [state]);

    const folders = useMemo(() =>
            folderSelectors(state.folders, state.tasks),
        [state.folders, state.tasks]
    );
    const tags = useMemo(() => tagSelectors(state.tags), [state.tags]);

    const tasks = useMemo(() => {
        const foldersById = state.folders;
        const tagsById = state.tags;
        return Object.values(state.tasks).map(t => toTask(t, foldersById, tagsById, formatDateText));
    }, [state.folders, state.tags, state.tasks]);

    const updateTask = (task: Task) => {
        setState((prev) => {
            const current = prev.tasks[task.id];
            if (!current) return prev;

            return {
                ...prev,
                tasks: {
                    ...prev.tasks,
                    [task.id]: {
                        ...current,
                        title: task.title,
                        isDone: task.isDone,
                        priority: task.priority,
                        isBookmarked: task.isBookmarked,
                    },
                },
            };
        });
    };

    const removeTask = (taskId: string) => {
        setState((prev) => {
            if (!prev.tasks[taskId]) return prev;
            const nextTasks = {...prev.tasks};
            delete nextTasks[taskId];

            return {
                ...prev,
                tasks: nextTasks,
            };
        });
    };

    const addTask = (input: CreateTaskInput) => {
        console.log(input);

        const title = input.title.trim();
        if (!title) return;

        console.log(input.dueDate);

        setState((prev) => {
            const id = generateUUID();
            const folderId = input.folderId ?? Object.keys(prev.folders)[0] ?? "";
            const nextTask: TaskEntity = {
                id,
                title,
                isDone: false,
                priority: input.priority as Task["priority"],
                folderId,
                tagIds: input.tagIds ?? [],
                dueDate: input.dueDate,
                createdAt: Date.now(),
                isBookmarked: false,
            };

            const targetFolder = prev.folders[folderId];

            return {
                ...prev,
                folders: targetFolder
                    ? {
                        ...prev.folders,
                        [folderId]: {
                            ...targetFolder,
                            taskIds: [...targetFolder.taskIds, id],
                        },
                    }
                    : prev.folders,
                tasks: {
                    ...prev.tasks,
                    [id]: nextTask,
                },
            };
        });
    };

    const addFolder = (title: string) => {
        const folderName = title.trim();

        if (!folderName) return;

        setState((prev) => {
            const id = generateUUID();
            const newFoler: FolderEntity = {
                id: id,
                title: folderName,
                taskIds: [],
                canRemove: true,
            }

            return {
                ...prev,
                folders: {...prev.folders, [id]: newFoler}
            }
        })
    }

    return {
        folders,
        tags,
        tasks,
        addFolder,
        addTask,
        updateTask,
        removeTask,
    };
}
