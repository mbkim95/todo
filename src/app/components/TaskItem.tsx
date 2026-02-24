import {Checkbox} from "@/components/ui/checkbox.tsx";
import {Badge} from "@/components/ui/badge.tsx";
import {Calendar, Edit2, Hash, Inbox, Trash2} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import type {Task} from "@/app/model/Task.tsx";

export function TaskItem({task}: { task: Task }) {
    return (
        <div key={task.id}
             className="group bg-card p-4 rounded-2xl border border-border flex items-center gap-4 hover:border-primary/50 hover:shadow-md transition-all duration-200">
            <Checkbox id={`task-${task.id}`} className="w-5 h-5 rounded-md border-muted-foreground/30"/>

            <div className="flex-1 space-y-1.5 min-w-0">
                <div className="flex items-center gap-3">
                    <label htmlFor={`task-${task.id}`}
                           className="text-[15px] font-semibold cursor-pointer group-hover:text-primary transition-colors truncate">
                        {task.title}
                    </label>
                    <Badge variant={task.priority === 'High' ? 'destructive' : 'secondary'}
                           className="text-[9px] h-4.5 px-1.5 uppercase tracking-wider">
                        {task.priority}
                    </Badge>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Inbox className="w-3 h-3"/>
                        {task.folder}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-primary font-bold">
                        <Hash className="w-3 h-3"/>
                        {task.tag}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5"/>
                        {task.date}
                    </div>
                </div>
            </div>

            <div
                className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-1 group-hover:translate-x-0 shrink-0">
                <Button variant="ghost" size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground">
                    <Edit2 className="w-4 h-4"/>
                </Button>
                <Button variant="ghost" size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="w-4 h-4"/>
                </Button>
            </div>
        </div>
    );
}