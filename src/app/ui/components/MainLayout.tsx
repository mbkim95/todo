import type {Task} from "@/app/ui/models/Task.ts";
import {Header} from "@/app/ui/components/Header.tsx";
import {ScrollArea} from "@/app/ui/components/ui/scroll-area.tsx";
import {Badge} from "@/app/ui/components/ui/badge.tsx";
import {TaskItem} from "@/app/ui/components/TaskItem.tsx";
import {useState} from "react";
import type {Folder} from "@/app/ui/models/Folder.ts";
import type {Tag} from "@/app/ui/models/Tag.ts";
import {TaskCreateModal, type AddTaskInput} from "@/app/ui/components/TaskCreateModal.tsx";

export function MainLayout(
    {
        tasks,
        folders,
        tags,
        onTaskChanged,
        onTaskAdded,
    }: {
        tasks: Task[],
        folders: Folder[],
        tags: Tag[],
        onTaskChanged: (task: Task) => void,
        onTaskAdded: (input: AddTaskInput) => void,
    },
) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const closeModal = () => setIsCreateOpen(false);

    return (
        <main className="flex-1 flex flex-col bg-background/50">

            {/* HEADER: Search & Global Actions */}
            <Header onCreateClick={() => setIsCreateOpen((prev) => !prev)}/>

            <TaskCreateModal
                open={isCreateOpen}
                folders={folders}
                tags={tags}
                onClose={closeModal}
                onSubmit={onTaskAdded}
            />

            {/* TASK LIST AREA */}
            <ScrollArea className="flex-1">
                <div className="mx-auto p-8 space-y-4">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            전체 할 일
                            <Badge variant="secondary" className="font-bold">{tasks.length}</Badge>
                        </h2>
                    </div>

                    {/* Task Card Item */}
                    {tasks.map((task) => (
                        <TaskItem key={task.id} task={task} onTaskChanged={onTaskChanged}/>
                    ))}
                </div>
            </ScrollArea>
        </main>
    );
}
