'use client'

import {useMemo, useState} from "react";
import type {Folder} from "../ui/models/Folder";
import type {Tag} from "../ui/models/Tag";
import type {Task} from "../ui/models/Task";
import {sortTasks, TASK_SORTING, type TaskSorting} from "../ui/models/TaskSorting";
import {useTaskManager} from "./useTaskManager";
import type {CreateTaskInput} from "./useTaskManager";

export interface SidebarView {
    folders: Folder[];
    tags: Tag[];
    taskCount: number;
}

export interface SidebarActions {
    createFolder: (title: string) => void;
    removeFolder: (folder: Folder) => void;
}

export interface MainLayoutView {
    tasks: Task[];
    folders: Folder[];
    tags: Tag[];
    sorting: {
        current: TaskSorting;
        options: TaskSorting[];
    };
}

export interface MainLayoutActions {
    createTask: (input: CreateTaskInput) => void;
    toggleTaskCompletion: (taskId: string) => void;
    toggleTaskBookmark: (taskId: string) => void;
    removeTask: (taskId: string) => void;
    changeSorting: (sorting: TaskSorting) => void;
}

export function useTaskManagerView() {
    const taskManager = useTaskManager();
    const [currentSorting, setCurrentSorting] = useState<TaskSorting>(TASK_SORTING.LATEST_CREATED);

    const sortedTasks = useMemo(
        () => sortTasks(taskManager.tasks, currentSorting),
        [currentSorting, taskManager.tasks],
    );

    const sidebarView = useMemo<SidebarView>(() => ({
        folders: taskManager.folders,
        tags: taskManager.tags,
        taskCount: taskManager.tasks.length,
    }), [taskManager.folders, taskManager.tags, taskManager.tasks.length]);

    const sidebarActions: SidebarActions = {
        createFolder: taskManager.createFolder,
        removeFolder: (folder: Folder) => taskManager.removeFolder(folder.id),
    };

    const mainLayoutView = useMemo<MainLayoutView>(() => ({
        tasks: sortedTasks,
        folders: taskManager.folders,
        tags: taskManager.tags,
        sorting: {
            current: currentSorting,
            options: Object.values(TASK_SORTING),
        },
    }), [currentSorting, sortedTasks, taskManager.folders, taskManager.tags]);

    const mainLayoutActions: MainLayoutActions = {
        createTask: taskManager.createTask,
        toggleTaskCompletion: taskManager.toggleTaskCompletion,
        toggleTaskBookmark: taskManager.toggleTaskBookmark,
        removeTask: taskManager.removeTask,
        changeSorting: setCurrentSorting,
    };

    return {
        sidebarView,
        sidebarActions,
        mainLayoutView,
        mainLayoutActions,
    };
}
