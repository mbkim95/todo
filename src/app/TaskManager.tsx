import {SideBar} from "@/app/ui/components/SideBar.tsx";
import {MainLayout} from "@/app/ui/components/MainLayout.tsx";
import {useTaskManager} from "@/app/hooks/useTaskManager.ts";

export function TaskManager() {
    const {folders, tags, tasks, addTask, updateTask} = useTaskManager();

    return (
        <div className="flex h-screen w-full bg-background text-foreground">

            {/* --- SIDEBAR --- */}
            <SideBar folders={folders} tags={tags} tasks={tasks}/>

            {/* --- MAIN AREA --- */}
            <MainLayout
                tasks={tasks}
                folders={folders}
                tags={tags}
                onTaskAdded={addTask}
                onTaskChanged={updateTask}
            />
        </div>
    );
}
