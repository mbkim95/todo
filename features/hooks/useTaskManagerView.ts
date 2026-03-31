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
    selectedFolderId: string | null;
}

export interface SidebarActions {
    createFolder: (title: string) => void;
    removeFolder: (folder: Folder) => void;
    selectFolder: (folderId: string | null) => void;
}

export interface MainLayoutView {
    tasks: Task[];
    title: string;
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
    const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

    const filteredTasks = useMemo(() => {
        if (!selectedFolderId) return taskManager.tasks;
        return taskManager.tasks.filter((task) => task.folderId === selectedFolderId);
    }, [selectedFolderId, taskManager.tasks]);

    const sortedTasks = useMemo(
        () => sortTasks(filteredTasks, currentSorting),
        [currentSorting, filteredTasks],
    );

    const sidebarView = useMemo<SidebarView>(() => ({
        folders: taskManager.folders,
        tags: taskManager.tags,
        taskCount: taskManager.tasks.length,
        selectedFolderId,
    }), [selectedFolderId, taskManager.folders, taskManager.tags, taskManager.tasks.length]);

    const sidebarActions: SidebarActions = {
        createFolder: taskManager.createFolder,
        removeFolder: (folder: Folder) => taskManager.removeFolder(folder.id),
        selectFolder: setSelectedFolderId,
    };

    const mainLayoutView = useMemo<MainLayoutView>(() => {
        const selectedFolderTitle = selectedFolderId
            ? taskManager.folders.find((folder) => folder.id === selectedFolderId)?.title ?? "전체 할 일"
            : "전체 할 일";

        return {
            tasks: sortedTasks,
            title: selectedFolderTitle,
            folders: taskManager.folders,
            tags: taskManager.tags,
            sorting: {
                current: currentSorting,
                options: Object.values(TASK_SORTING),
            },
        };
    }, [currentSorting, selectedFolderId, sortedTasks, taskManager.folders, taskManager.tags]);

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
