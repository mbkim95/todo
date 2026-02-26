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

export function SideBar({folders, tags, tasks}: { folders: Folder[], tags: Tag[], tasks: Task[] }) {
    return (
        <aside className="w-72 border-r bg-card flex flex-col shadow-sm">
            <div className="p-6">
                <div className="flex items-center gap-2.5 px-1 mb-8">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-5 h-5 text-primary-foreground"/>
                    </div>
                    <span className="font-extrabold text-xl tracking-tight italic">TaskManager</span>
                </div>

                <nav className="space-y-7">
                    {/* 1. 스마트 필터 섹션 */}
                    <div className="space-y-1">
                        <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider px-2 mb-2">Smart
                            Views</p>
                        <Button variant="secondary" className="w-full justify-between shadow-none">
                                <span className="flex items-center gap-2 font-semibold">
                                    <LayoutGrid className="w-4 h-4"/>
                                    전체 할 일
                                </span>
                            {tasks.length}
                        </Button>
                        <Button variant="ghost"
                                className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
                            <Clock className="w-4 h-4"/>
                            오늘 마감
                        </Button>
                        <Button variant="ghost"
                                className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
                            <Bookmark className="w-4 h-4"/>
                            중요
                        </Button>
                    </div>

                    {/* 2. 폴더 섹션 (CRUD) */}
                    <section className="space-y-2">
                        <div className="flex items-center justify-between px-2">
                            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Folders</p>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                                <FolderPlus className="w-4 h-4 text-muted-foreground"/>
                            </Button>
                        </div>
                        <ScrollArea className="h-55 pr-3">
                            <div className="space-y-1">

                                {folders.map((folder) => (
                                    <div key={folder.id}
                                         className="group flex items-center justify-between px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-2 h-2 rounded-full bg-primary/60"/>
                                            <span className="font-medium">{folder.title}</span>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"
                                                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <MoreHorizontal className="w-3.5 h-3.5"/>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-32">
                                                <DropdownMenuItem className="gap-2"><Edit2
                                                    className="w-3.5 h-3.5"/> 이름 수정</DropdownMenuItem>
                                                {folder.canRemove && (<>
                                                    <DropdownMenuSeparator/>
                                                    <DropdownMenuItem
                                                        className="gap-2 text-destructive focus:text-destructive">
                                                        <Trash2 className="w-3.5 h-3.5"/> 삭제
                                                    </DropdownMenuItem>
                                                </>)
                                                }
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </section>

                    {/* 3. 태그 섹션 */}
                    <section className="space-y-3">
                        <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider px-2">Quick
                            Tags</p>
                        <div className="flex flex-wrap gap-1.5 px-2">
                            {tags.map((tag) => (
                                    <Badge variant="outline" key={tag.id}
                                           className="hover:bg-accent transition-colors cursor-pointer font-normal border-border">
                                        #{tag.title}
                                    </Badge>
                                )
                            )}
                        </div>
                    </section>
                </nav>
            </div>
        </aside>
    );
}