import type {LucideIcon} from "lucide-react";
import {Bookmark, CheckCircle2, Clock, Edit2, FolderPlus, LayoutGrid, MoreHorizontal, Trash2} from "lucide-react";
import {Button} from "@/app/ui/components/ui/button.tsx";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/app/ui/components/ui/dropdown-menu.tsx";
import {ScrollArea} from "@/app/ui/components/ui/scroll-area.tsx";
import {Badge} from "@/app/ui/components/ui/badge.tsx";
import type {Tag} from "@/app/ui/models/Tag.ts";
import type {Folder} from "@/app/ui/models/Folder.ts";
import type {Task} from "@/app/ui/models/Task.ts";
import {useState} from "react";
import {FolderCreateModal} from "@/app/ui/components/FolderCreateModal.tsx";

type SideBarProps = { folders: Folder[], tags: Tag[], tasks: Task[], onFolderCreated: (title: string) => void };

type SmartViewButtonProps = {
    icon: LucideIcon,
    label: string,
    count?: number,
    active?: boolean,
};

function SectionTitle({title, className = ""}: { title: string, className?: string }) {
    return <p
        className={`text-[11px] font-bold text-muted-foreground uppercase tracking-wider ${className}`}>{title}</p>;
}

function SmartViewButton({icon: Icon, label, count, active = false}: SmartViewButtonProps) {
    if (active) {
        return (
            <Button variant="secondary" className="w-full justify-between">
                <span className="flex items-center gap-2 font-semibold">
                    <Icon className="w-4 h-4"/>
                    {label}
                </span>
                {count}
            </Button>
        );
    }

    return (
        <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
            <Icon className="w-4 h-4"/>
            {label}
        </Button>
    );
}

function FolderRow({folder}: { folder: Folder }) {
    return (
        <div
            className="group flex h-9 w-full cursor-pointer items-center justify-between rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary/60"/>
                <span>{folder.title}</span>
            </div>

            <div className="flex items-center gap-1">
                <span className="px-1 text-xs tabular-nums">{folder.taskCount}</span>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon"
                                className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100">
                            <MoreHorizontal className="w-3.5 h-3.5"/>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-32">
                        <DropdownMenuItem className="gap-2">
                            <Edit2 className="w-3.5 h-3.5"/>
                            이름 수정
                        </DropdownMenuItem>
                        {folder.canRemove && (
                            <>
                                <DropdownMenuSeparator/>
                                <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
                                    <Trash2 className="w-3.5 h-3.5"/>
                                    삭제
                                </DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    );
}

export function SideBar({folders, tags, tasks, onFolderCreated}: SideBarProps) {
    const [isFolderCreateModalOpen, setFolderCreateModalOpen] = useState(false);

    const handleSubmit = (input: string) => {
        setFolderCreateModalOpen(false);
        onFolderCreated(input)
    }

    return (
        <aside className="w-72 border-r bg-card shadow-sm">
            <div className="p-6">
                <div className="flex items-center gap-2.5 px-1 mb-8">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-5 h-5 text-primary-foreground"/>
                    </div>
                    <span className="font-extrabold text-xl tracking-tight italic">TaskManager</span>
                </div>

                <nav className="space-y-7">
                    <section className="space-y-1">
                        <SectionTitle title="Smart Views" className="px-2 mb-2"/>
                        <SmartViewButton icon={LayoutGrid} label="전체 할 일" count={tasks.length} active/>
                        <SmartViewButton icon={Clock} label="오늘 마감 (미구현)"/>
                        <SmartViewButton icon={Bookmark} label="중요 (미구현)"/>
                    </section>

                    <section className="space-y-2">
                        <div className="flex items-center justify-between px-2">
                            <SectionTitle title="Folders"/>
                            <Button variant="ghost" size="icon" className="h-6 w-6"
                                    onClick={() => setFolderCreateModalOpen(true)}>
                                <FolderPlus className="w-4 h-4 text-muted-foreground"/>
                            </Button>

                            {isFolderCreateModalOpen &&
                                <FolderCreateModal onClose={() => setFolderCreateModalOpen(false)}
                                                   onSubmit={handleSubmit}/>
                            }
                        </div>
                        <ScrollArea className="h-55">
                            <div className="space-y-1">
                                {folders.map((folder) => <FolderRow key={folder.id} folder={folder}/>)}
                            </div>
                        </ScrollArea>
                    </section>

                    <section className="space-y-3">
                        <SectionTitle title="Quick Tags" className="px-2"/>
                        <div className="flex flex-wrap gap-1.5 px-2">
                            {tags.map((tag) => (
                                <Badge
                                    variant="outline"
                                    key={tag.id}
                                    className="cursor-pointer border-border font-normal transition-colors hover:bg-accent">
                                    #{tag.title}
                                </Badge>
                            ))}
                        </div>
                    </section>
                </nav>
            </div>
        </aside>
    );
}
