'use client'

import {useEffect, useMemo, useReducer} from "react";
import type {Task} from "../ui/models/Task.ts";
import type {TaskEntity} from "../domain/entities/TaskEntity.ts";
import type {Priority} from "../domain/entities/Priority.ts";
import type {FolderEntity} from "../domain/entities/FolderEntity.ts";
import type {StorageState} from "../storage/schema.ts";
import {formatDateText, generateUUID} from "./utils";
import {loadState, saveState} from "../storage/stateStorage";
import {folderSelectors} from "../domain/selector/folderSelectors";
import {tagSelectors} from "../domain/selector/tagSelectors";
import {toTask} from "../domain/mapper/taskViewMapper";

export interface CreateTaskInput {
    title: string;
    folderId: string;
    tagIds?: string[];
    priority: Priority;
    dueDate: string;
}

type State = StorageState

type Action =
    | { type: 'add_task'; input: CreateTaskInput }
    | { type: 'update_task'; task: Task }
    | { type: 'remove_task'; taskId: string }
    | { type: 'add_folder'; title: string }
    | { type: 'remove_folder'; folderId: string }

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'add_task': {
            const title = action.input.title.trim();
            if (!title) return state;

            const id = generateUUID();
            const folderId = action.input.folderId ?? Object.keys(state.folders)[0] ?? "";
            const nextTask: TaskEntity = {
                id,
                title,
                isDone: false,
                priority: action.input.priority as Task["priority"],
                folderId,
                tagIds: action.input.tagIds ?? [],
                dueDate: action.input.dueDate,
                createdAt: Date.now(),
                isBookmarked: false,
            };

            const targetFolder = state.folders[folderId];

            return {
                ...state,
                folders: targetFolder
                    ? {
                        ...state.folders,
                        [folderId]: {
                            ...targetFolder,
                            taskIds: [...targetFolder.taskIds, id],
                        },
                    }
                    : state.folders,
                tasks: {
                    ...state.tasks,
                    [id]: nextTask,
                },
            };
        }
        case 'update_task': {
            const task = action.task;
            const current = state.tasks[task.id];
            if (!current) return state;

            return {
                ...state,
                tasks: {
                    ...state.tasks,
                    [task.id]: {
                        ...current,
                        title: task.title,
                        isDone: task.isDone,
                        priority: task.priority,
                        isBookmarked: task.isBookmarked,
                    },
                },
            };
        }
        case 'remove_task': {
            const taskId = action.taskId;
            if (!state.tasks[taskId]) return state;

            const nextTasks = {...state.tasks};
            delete nextTasks[taskId];

            return {...state, tasks: nextTasks};
        }
        case 'add_folder': {
            const title = action.title;
            const folderName = title.trim();

            if (!folderName) return state;

            const id = generateUUID();
            const newFolder: FolderEntity = {
                id: id,
                title: folderName,
                taskIds: [],
                canRemove: true,
            }

            return {
                ...state,
                folders: {...state.folders, [id]: newFolder}
            };
        }
        case 'remove_folder': {
            const folderId = action.folderId;
            const targetFolder = state.folders[folderId];
            if (!targetFolder || !targetFolder.canRemove) return state;

            const nextFolders = {...state.folders};
            delete nextFolders[folderId];

            const nextTasks = Object.fromEntries(
                Object.entries(state.tasks).filter(([, task]) => task.folderId !== folderId)
            );

            return {
                ...state,
                folders: nextFolders,
                tasks: nextTasks,
            };
        }
        default:
            return state;
    }
}

export function useTaskManager() {
    // TODO: 초기 렌더에서 storage를 읽지 않고 useEffect에서 localStorage 값을 hydrate하도록 수정 필요
    const [state, dispatch] = useReducer(reducer, undefined, loadState);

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
        dispatch({type: 'update_task', task: task})
    };

    const removeTask = (taskId: string) => {
        dispatch({type: 'remove_task', taskId: taskId})
    };

    const addTask = (input: CreateTaskInput) => {
        dispatch({type: 'add_task', input: input})
    };

    const addFolder = (title: string) => {
        dispatch({type: 'add_folder', title: title})
    }

    const removeFolder = (folderId: string) => {
        dispatch({type: 'remove_folder', folderId});
    };

    return {
        folders,
        tags,
        tasks,
        addFolder,
        removeFolder,
        addTask,
        updateTask,
        removeTask,
    };
}
