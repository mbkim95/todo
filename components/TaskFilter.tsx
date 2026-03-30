import {Badge} from "./ui/badge";
import {ChevronRight, Plus, SortAsc} from "lucide-react";
import {Separator} from "./ui/separator";
import {Button} from "./ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "./ui/dropdown-menu";
import {TASK_SORTING_LABEL, type TaskSorting} from "../features/ui/models/TaskSorting";

export interface TaskFilterProps {
    sorting: {
        current: TaskSorting;
        options: TaskSorting[];
    };
    onSortingChanged: (sorting: TaskSorting) => void;
}

export function TaskFilter({sorting, onSortingChanged}: TaskFilterProps) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Badge variant="secondary"
                       className="h-8 gap-1 pl-2 pr-1 rounded-lg border border-border/50">
                    필터: 미완료 <Plus className="w-3 h-3 rotate-45 ml-1 cursor-pointer opacity-60"/>
                </Badge>
                <Badge variant="outline" className="h-8 gap-1 pl-2 pr-1 rounded-lg border-border">
                    태그: #기획 <Plus className="w-3 h-3 rotate-45 ml-1 cursor-pointer opacity-60"/>
                </Badge>
                <Separator orientation="vertical" className="h-4 mx-2"/>
                <Button variant="link"
                        className="text-xs text-muted-foreground h-auto p-0 underline-offset-4">초기화</Button>
            </div>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost"
                            size="sm"
                            className="gap-2 text-muted-foreground font-medium hover:text-foreground"
                    >
                        <SortAsc className="w-4 h-4"/>{TASK_SORTING_LABEL[sorting.current]}<ChevronRight
                        className="w-3.5 h-3.5 rotate-90"/>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {sorting.options.map((option) =>
                        <DropdownMenuItem key={option} onClick={() => onSortingChanged(option)}>
                            {TASK_SORTING_LABEL[option]}
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
