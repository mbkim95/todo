import {SearchBar} from "./SearchBar";
import {Button} from "./ui/button";
import {Plus} from "lucide-react";
import {TaskFilter} from "./TaskFilter";
import type {TaskSorting} from "../features/ui/models/TaskSorting";
import {useState} from "react";
import * as sea from "node:sea";

export interface HeaderProps {
    sorting: {
        current: TaskSorting;
        options: TaskSorting[];
    };
    onSortingChanged: (sorting: TaskSorting) => void;
    onCreateClick: () => void;
    searchQuery: string;
    onSearchQueryChanged: (query: string) => void;
}

export function Header({sorting, onSortingChanged, onCreateClick, searchQuery, onSearchQueryChanged}: HeaderProps) {
    return (
        <header className="flex flex-col gap-5 border-b bg-card px-8 py-5">
            <div className="flex items-center justify-center-safe gap-8">
                <SearchBar query={searchQuery} onQueryChanged={onSearchQueryChanged}/>
                <Button
                    onClick={onCreateClick}
                    className="h-11 px-6 rounded-xl font-bold gap-2 shadow-sm transition-transform active:scale-95">
                    <Plus className="w-5 h-5"/> 새 할 일 추가
                </Button>
            </div>
            <TaskFilter
                sorting={sorting}
                onSortingChanged={onSortingChanged}
            />
        </header>
    );
}
