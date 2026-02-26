import {SearchBar} from "@/app/ui/components/SearchBar.tsx";
import {Button} from "@/app/ui/components/ui/button.tsx";
import {Plus} from "lucide-react";
import {TaskFilter} from "@/app/ui/components/TaskFilter.tsx";
import type {TaskSorting} from "@/app/ui/models/TaskSorting.ts";

export function Header({currentSorting, sortingList, onSortingChanged, onCreateClick}: {
    currentSorting: TaskSorting,
    sortingList: TaskSorting[],
    onSortingChanged: (sorting: TaskSorting) => void,
    onCreateClick: () => void
}) {
    return (
        <header className="flex flex-col gap-5 border-b bg-card px-8 py-5">
            <div className="flex items-center justify-center-safe gap-8">
                <SearchBar/>
                <Button
                    onClick={onCreateClick}
                    className="h-11 px-6 rounded-xl font-bold gap-2 shadow-sm transition-transform active:scale-95">
                    <Plus className="w-5 h-5"/> 새 할 일 추가
                </Button>
            </div>
            <TaskFilter
                currentSorting={currentSorting}
                sortingList={sortingList}
                onSortingChanged={onSortingChanged}
            />
        </header>
    );
}
