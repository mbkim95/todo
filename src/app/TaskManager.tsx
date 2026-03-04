import {SideBar} from "@/app/ui/components/SideBar.tsx";
import {MainLayout} from "@/app/ui/components/MainLayout.tsx";
import {useTaskManager} from "@/app/hooks/useTaskManager.ts";
import {sortTasks, TASK_SORTING, type TaskSorting} from "@/app/ui/models/TaskSorting.ts";
import {useMemo, useState} from "react";
import type {Folder} from "@/app/ui/models/Folder.ts";
import {Toaster} from "@/app/ui/components/ui/sonner.tsx";

export function TaskManager() {
    const {folders, tags, tasks, addFolder, removeFolder, addTask, updateTask, removeTask} = useTaskManager();
    const [currentSorting, setCurrentSorting] = useState<TaskSorting>(TASK_SORTING.LATEST_CREATED);
    const sortingList: TaskSorting[] = Object.values(TASK_SORTING);
    const sortedTasks = useMemo(() => sortTasks(tasks, currentSorting), [tasks, currentSorting]);

    function handleTaskSorting(sorting: TaskSorting) {
        setCurrentSorting(sorting);
    }

    function handleFolderDeleteButtonClick(folder: Folder) {
        removeFolder(folder.id);
    }

    return (
        <div className="flex h-screen w-full bg-background text-foreground">
            <SideBar
                folders={folders}
                tags={tags}
                tasks={tasks}
                onFolderCreated={addFolder}
                onFolderDeleteButtonClick={handleFolderDeleteButtonClick}
            />
            <MainLayout
                tasks={sortedTasks}
                folders={folders}
                tags={tags}
                onTaskAdded={addTask}
                onTaskChanged={updateTask}
                onTaskRemoved={removeTask}
                currentSorting={currentSorting}
                sortingList={sortingList}
                onSortingChanged={handleTaskSorting}
            />
            <Toaster/>
        </div>
    );
}
