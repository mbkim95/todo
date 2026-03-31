'use client'

import {
    Bookmark,
    CheckCircle2,
    Clock,
    Edit2,
    FolderPlus,
    type LucideIcon,
    MoreHorizontal,
    Trash2,
    Trash2Icon
} from "lucide-react";
import type {Folder} from "../features/ui/models/Folder";
import {useState} from "react";
import {toast} from "sonner";
import {Button} from "./ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "./ui/dropdown-menu";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel,
    AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle
} from "./ui/alert-dialog";
import {FolderCreateModal} from "./FolderCreateModal";
import {ScrollArea} from "./ui/scroll-area";
import {Badge} from "./ui/badge";
import type {SidebarActions, SidebarView} from "../features/hooks/useTaskManagerView";

type SideBarProps = {
    view: SidebarView;
    actions: SidebarActions;
};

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

function FolderRow({
                       folder,
                       active = false,
                       onClick,
                       onDeleteButtonClick
                   }: {
    folder: Folder,
    active?: boolean,
    onClick: () => void
    onDeleteButtonClick: (folder: Folder) => void
}) {
    return (
        <div
            className={`group flex h-9 w-full cursor-pointer items-center justify-between rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
            onClick={onClick}
        >
            <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary/60"/>
                <span>{folder.title}</span>
            </div>

            <div className="flex items-center gap-1">
                <span className="px-1 text-xs tabular-nums">{folder.taskCount}</span>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
                            onClick={(event) => event.stopPropagation()}
                        >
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
                                <DropdownMenuItem
                                    className="gap-2 text-destructive focus:text-destructive"
                                    onClick={(event) => {
                                        event.stopPropagation()
                                        onDeleteButtonClick(folder)
                                    }}
                                >
                                    <Trash2 className="w-3.5 h-3.5"/>
                                    삭제
                                </DropdownMenuItem>
                            </>
                        )}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
</div>
)
    ;
}

function FolderDeleteAlertDialog({open, folder, onOpenChange, onConfirm}: {
    open: boolean;
    folder: Folder | null;
    onOpenChange: (open: boolean) => void;
    onConfirm: (folder: Folder) => void;
}) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent size="sm">
                <AlertDialogHeader>
                    <AlertDialogMedia>
                        <Trash2Icon/>
                    </AlertDialogMedia>
                    <AlertDialogTitle>폴더 삭제</AlertDialogTitle>
                </AlertDialogHeader>
                <AlertDialogDescription>
                    {folder
                        ? `'${folder.title}' 폴더를 삭제하시겠습니까?`
                        : "삭제하시겠습니까?"}
                </AlertDialogDescription>
                <AlertDialogFooter>
                    <AlertDialogCancel>아니오</AlertDialogCancel>
                    <AlertDialogAction
                        variant="destructive"
                        onClick={() => {
                            if (!folder) return;

                            if (folder.taskCount > 0) {
                                toast.error("폴더를 비워주세요", {
                                    duration: 3000,
                                })
                                return;
                            }

                            onConfirm(folder);
                        }}
                    >
                        예
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export function SideBar({view, actions}: SideBarProps) {
    const [isFolderCreateModalOpen, setFolderCreateModalOpen] = useState(false);
    const [isFolderDeleteModalOpen, setIsFolderDeleteModalOpen] = useState(false);
    const [selectedFolderForDelete, setSelectedFolderForDelete] = useState<Folder | null>(null);

    const handleSubmit = (input: string) => {
        setFolderCreateModalOpen(false);
        actions.createFolder(input)
    }

    const handleFolderDeleteButtonClick = (folder: Folder) => {
        setSelectedFolderForDelete(folder);
        setIsFolderDeleteModalOpen(true);
    }

    const totalFolder: Folder = {
        id: 'total-folder',
        title: '전체 할 일',
        taskCount: view.taskCount,
        canRemove: false,
    };

    return (
        <aside className="w-72 border-r bg-card shadow-sm">
            <FolderDeleteAlertDialog
                open={isFolderDeleteModalOpen}
                folder={selectedFolderForDelete}
                onOpenChange={(open) => {
                    setIsFolderDeleteModalOpen(open);
                    if (!open) {
                        setSelectedFolderForDelete(null);
                    }
                }}
                onConfirm={(folder) => {
                    actions.removeFolder(folder);
                    setSelectedFolderForDelete(null);
                }}
            />

            <div className="p-6">
                <div className="flex items-center gap-2.5 px-1 mb-8">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-5 h-5 text-primary-foreground"/>
                    </div>
                    <span className="font-extrabold text-xl tracking-tight italic">TaskManager</span>
                </div>

                <nav className="space-y-7">
                    <section className="space-y-2">
                        <div className="flex items-center justify-between px-2">
                            <SectionTitle title="Views"/>
                            <Button variant="ghost" size="icon" className="h-6 w-6"
                                    onClick={() => setFolderCreateModalOpen(true)}>
                                <FolderPlus className="w-4 h-4 text-muted-foreground"/>
                            </Button>

                            {isFolderCreateModalOpen &&
                                <FolderCreateModal
                                    onClose={() => setFolderCreateModalOpen(false)}
                                    onSubmit={handleSubmit}
                                />
                            }
                        </div>
                        <ScrollArea className="h-55">
                            <div className="space-y-1">
                                <FolderRow
                                    folder={totalFolder}
                                    active={view.selectedFolderId === null}
                                    onClick={() => actions.selectFolder(null)}
                                    onDeleteButtonClick={() => {
                                    }}
                                />
                                {view.folders.map((folder) => (
                                    <FolderRow
                                        key={folder.id}
                                        folder={folder}
                                        active={view.selectedFolderId === folder.id}
                                        onClick={() => actions.selectFolder(folder.id)}
                                        onDeleteButtonClick={handleFolderDeleteButtonClick}
                                    />))}
                            </div>
                        </ScrollArea>
                    </section>

                    <section className="space-y-1">
                        <SectionTitle title="Smart Views" className="px-2 mb-2"/>
                        <SmartViewButton icon={Clock} label="오늘 마감 (미구현)"/>
                        <SmartViewButton icon={Bookmark} label="중요 (미구현)"/>
                    </section>

                    <section className="space-y-3">
                        <SectionTitle title="Quick Tags" className="px-2"/>
                        <div className="flex flex-wrap gap-1.5 px-2">
                            {view.tags.map((tag) => (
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
