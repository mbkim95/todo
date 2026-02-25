import {SearchBar} from "@/app/ui/components/SearchBar.tsx";
import {Button} from "@/app/ui/components/ui/button.tsx";
import {Plus} from "lucide-react";
import {TaskFilter} from "@/app/ui/components/TaskFilter.tsx";

export function Header({onCreateClick}: { onCreateClick: () => void }) {
    return (
        <header className="bg-card border-b px-8 py-5 flex flex-col gap-5">
            <div className="flex items-center justify-center-safe gap-8">
                <SearchBar/>
                <Button
                    onClick={onCreateClick}
                    className="h-11 px-6 rounded-xl font-bold gap-2 shadow-sm transition-transform active:scale-95">
                    <Plus className="w-5 h-5"/> 새 할 일 추가
                </Button>
            </div>

            {/* FILTER & SORT BAR */}
            <TaskFilter/>
        </header>
    );
}
