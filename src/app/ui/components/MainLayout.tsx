import type {Task} from "@/app/ui/models/Task.ts";
import {Header} from "@/app/ui/components/Header.tsx";
import {ScrollArea} from "@/app/ui/components/ui/scroll-area.tsx";
import {Badge} from "@/app/ui/components/ui/badge.tsx";
import {TaskItem} from "@/app/ui/components/TaskItem.tsx";
import {useState} from "react";
import type {Folder} from "@/app/ui/models/Folder.ts";
import type {Tag} from "@/app/ui/models/Tag.ts";
import {TaskCreateModal, type AddTaskInput} from "@/app/ui/components/TaskCreateModal.tsx";
import type {TaskSorting} from "@/app/ui/models/TaskSorting.ts";

type MainLayoutProps = {
    tasks: Task[],
    folders: Folder[],
    tags: Tag[],
    onTaskChanged: (task: Task) => void,
    onTaskAdded: (input: AddTaskInput) => void,
    onTaskRemoved: (taskId: string) => void,
    currentSorting: TaskSorting,
    sortingList: TaskSorting[],
    onSortingChanged: (sorting: TaskSorting) => void,
};

export function MainLayout(
    {
        tasks,
        folders,
        tags,
        onTaskChanged,
        onTaskAdded,
        onTaskRemoved,
        currentSorting,
        sortingList,
        onSortingChanged,
    }: MainLayoutProps) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    return (
        <main className="flex-1 flex flex-col bg-background/50">
            <Header
                currentSorting={currentSorting}
                sortingList={sortingList}
                onSortingChanged={onSortingChanged}
                onCreateClick={() => setIsCreateOpen((prev) => !prev)}
            />

            {isCreateOpen && <TaskCreateModal
                folders={folders}
                tags={tags}
                onClose={() => setIsCreateOpen(false)}
                onSubmit={onTaskAdded}
            />}

            <ScrollArea className="flex-1">
                <div className="mx-auto p-8 space-y-4">
                    <h2 className="mb-6 flex items-center gap-2 text-lg font-bold">
                        전체 할 일
                        <Badge variant="secondary" className="font-bold">{tasks.length}</Badge>
                    </h2>

                    {tasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onTaskChanged={onTaskChanged}
                            onTaskRemoved={onTaskRemoved}
                        />
                    ))}
                </div>
            </ScrollArea>
        </main>
    );
}
