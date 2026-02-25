import type {Task} from "@/app/view-models/Task.ts";
import {Header} from "@/app/components/Header.tsx";
import {ScrollArea} from "@/components/ui/scroll-area.tsx";
import {Badge} from "@/components/ui/badge.tsx";
import {TaskItem} from "@/app/components/TaskItem.tsx";

export function MainLayout({tasks}: { tasks: Task[] }) {
    return (
        <main className="flex-1 flex flex-col bg-background/50">

            {/* HEADER: Search & Global Actions */}
            <Header/>

            {/* TASK LIST AREA */}
            <ScrollArea className="flex-1">
                <div className="mx-auto p-8 space-y-4">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            전체 할 일 <Badge variant="secondary" className="font-bold">3</Badge>
                        </h2>
                    </div>

                    {/* Task Card Item */}
                    {tasks.map((task) => (
                        <TaskItem key={task.id} task={task}/>
                    ))}
                </div>
            </ScrollArea>
        </main>
    );
}