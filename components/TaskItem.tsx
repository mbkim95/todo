import {Checkbox} from "./ui/checkbox";
import {Badge} from "./ui/badge";
import {Bookmark, Calendar, Edit2, Hash, Inbox, Trash2} from "lucide-react";
import {Button} from "./ui/button";
import {Priority} from "../features/domain/entities/Priority";
import type {Task} from "../features/ui/models/Task";

export interface TaskItemProps {
    task: Task;
    onToggleCompletion: (taskId: string) => void;
    onToggleBookmark: (taskId: string) => void;
    onRemove: (taskId: string) => void;
}

export function TaskItem({task, onToggleCompletion, onToggleBookmark, onRemove}: TaskItemProps) {
    return (
        <div
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:border-primary/50 hover:shadow-md">
            <Checkbox
                id={`task-${task.id}`}
                className="w-5 h-5 rounded-md"
                checked={task.isDone}
                onCheckedChange={() => onToggleCompletion(task.id)}
            />

            <div className="flex-1 space-y-1.5 min-w-0">
                <div className="flex items-center gap-3">
                    <label htmlFor={`task-${task.id}`}
                           className={`text-[15px] font-semibold cursor-pointer group-hover:text-primary transition-colors truncate ${task.isDone ? "line-through text-muted-foreground" : ""}`}>
                        {task.title}
                    </label>
                    <Badge
                        variant={task.priority === Priority.High ? 'destructive' : task.priority === Priority.Medium ? 'default' : 'secondary'}
                        className="text-[9px] h-4.5 px-1.5 uppercase tracking-wider">
                        {task.priorityLabel}
                    </Badge>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Inbox className="w-3 h-3"/>
                        {task.folderTitle}
                    </div>
                    {task.tagTitles.map((tag) => (
                        <div key={tag} className="flex items-center gap-1.5 text-xs text-primary font-bold">
                            <Hash className="w-3 h-3"/>
                            {tag}
                        </div>
                    ))}
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5"/>
                        {task.dateText}
                    </div>
                </div>
            </div>

            <div
                className="flex shrink-0 items-center gap-1 opacity-0 transition-all translate-x-1 group-hover:translate-x-0 group-hover:opacity-100">
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                >
                    <Edit2 className="w-4 h-4"/>
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => onRemove(task.id)}
                >
                    <Trash2 className="w-4 h-4"/>
                </Button>

            </div>
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-primary"
                onClick={() => onToggleBookmark(task.id)}
            >
                <Bookmark className="w-4 h-4"/>
            </Button>
        </div>
    );
}
