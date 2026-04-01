'use client'

import {useState} from "react";
import {TaskCreateModal} from "./TaskCreateModal";
import {Header} from "./Header";
import {Badge} from "./ui/badge";
import {ScrollArea} from "./ui/scroll-area";
import {TaskItem} from "./TaskItem";
import type {MainLayoutActions, MainLayoutView} from "../features/hooks/useTaskManagerView";

type MainLayoutProps = {
    view: MainLayoutView;
    actions: MainLayoutActions;
};

export function MainLayout({view, actions}: MainLayoutProps) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <main className="flex-1 flex flex-col bg-background/50">
            <Header
                sorting={view.sorting}
                onSortingChanged={actions.changeSorting}
                onCreateClick={() => setIsCreateOpen((prev) => !prev)}
                searchQuery={searchQuery}
                onSearchQueryChanged={setSearchQuery}
            />

            {isCreateOpen && <TaskCreateModal
                options={{folders: view.folders, tags: view.tags}}
                onClose={() => setIsCreateOpen(false)}
                onSubmit={actions.createTask}
            />}

            <ScrollArea className="flex-1">
                <div className="mx-auto p-8 space-y-4">
                    <h2 className="mb-6 flex items-center gap-2 text-lg font-bold">
                        {view.title}
                        <Badge variant="secondary" className="font-bold">{view.tasks.length}</Badge>
                    </h2>

                    {view.tasks
                        .filter((task) => task.title.includes(searchQuery))
                        .map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggleCompletion={actions.toggleTaskCompletion}
                            onToggleBookmark={actions.toggleTaskBookmark}
                            onRemove={actions.removeTask}
                        />
                    ))}
                </div>
            </ScrollArea>
        </main>
    );
}
