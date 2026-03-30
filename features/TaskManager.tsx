'use client'

import {SideBar} from "../components/SideBar";
import {MainLayout} from "../components/MainLayout";
import {Toaster} from "../components/ui/sonner";
import {useTaskManagerView} from "./hooks/useTaskManagerView";

export function TaskManager() {
    const {sidebarView, sidebarActions, mainLayoutView, mainLayoutActions} = useTaskManagerView();

    return (
        <div className="flex h-screen w-full bg-background text-foreground">
            <SideBar view={sidebarView} actions={sidebarActions}/>
            <MainLayout view={mainLayoutView} actions={mainLayoutActions}/>
            <Toaster/>
        </div>
    );
}
