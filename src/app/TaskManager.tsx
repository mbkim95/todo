import {SideBar} from "@/app/components/SideBar.tsx";
import {MainLayout} from "@/app/components/MainLayout.tsx";
import {taskSelectors} from "@/app/selectos/taskSelectors.ts";
import {dummyFolders, dummyTags, dummyTasks} from "@/app/dummys.ts";
import type {Task} from "@/app/view-models/Task.ts";
import {tagSelectors} from "@/app/selectos/tagSelectors.ts";
import type {Tag} from "@/app/view-models/Tag.ts";
import type {Folder} from "@/app/view-models/Folder.ts";
import {folderSelectors} from "@/app/selectos/folderSelectors.ts";

export function TaskManager() {
    const folders: Folder[] = folderSelectors(dummyFolders, dummyTasks);
    const tasks: Task[] = taskSelectors(dummyFolders, dummyTags, dummyTasks);
    const tags: Tag[] = tagSelectors(dummyTags);

    return (
        <div className="flex h-screen w-full bg-background text-foreground">

            {/* --- SIDEBAR --- */}
            <SideBar folders={folders} tags={tags} tasks={tasks}/>

            {/* --- MAIN AREA --- */}
            <MainLayout tasks={tasks}/>
        </div>
    );
}