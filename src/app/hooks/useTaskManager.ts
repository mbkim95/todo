import type {StorageState} from "@/app/storage/schema.ts";
import {useEffect, useMemo, useState} from "react";
import {toTask} from "@/app/domain/mapper/taskViewMapper.ts";
import {folderSelectors} from "@/app/domain/selector/folderSelectors.ts";
import {tagSelectors} from "@/app/domain/selector/tagSelectors.ts";
import {loadState, saveState} from "@/app/storage/stateStorage.ts";
import type {Task} from "@/app/ui/models/Task.ts";
import {Priority} from "@/app/domain/entities/Priority.ts";

export interface CreateTaskInput {
    title: string;
    folderId?: string;
    tagIds?: string[];
    priority?: number;
    date?: string;
}

function formatDateText(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;

    return new Intl.DateTimeFormat("ko-KR", {
        month: "short",
        day: "numeric",
    }).format(date);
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

    const toggleTaskDone = (taskId: string) => {
        setState((prev) => {
            const current = prev.tasks[taskId];
            if (!current) return prev;

            return {
                ...prev,
                tasks: {
                    ...prev.tasks,
                    [taskId]: {
                        ...current,
                        isDone: !current.isDone,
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
        const title = input.title.trim();
        if (!title) return;

        setState((prev) => {
            const id = typeof crypto !== "undefined" && "randomUUID" in crypto
                ? crypto.randomUUID()
                : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
            const folderId = input.folderId ?? Object.keys(prev.folders)[0] ?? "";
            const nextTask = {
                id,
                title,
                isDone: false,
                priority: (input.priority ?? Priority.Medium) as Task["priority"],
                folderId,
                tagIds: input.tagIds ?? [],
                date: input.date ?? new Date().toISOString(),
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

    return {
        folders,
        tags,
        tasks,
        addTask,
        updateTask,
        removeTask,
        toggleTaskDone,
    };
}
