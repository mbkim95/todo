import {SideBar} from "@/app/components/SideBar.tsx";
import {MainLayout} from "@/app/components/MainLayout.tsx";

export function TaskManager() {
    return (
        <div className="flex h-screen w-full bg-background text-foreground">

            {/* --- SIDEBAR --- */}
            <SideBar/>

            {/* --- MAIN AREA --- */}
            <MainLayout/>
        </div>
    );
}