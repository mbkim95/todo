import React from 'react';
import {
    Search, Plus, FolderPlus, Tag, MoreHorizontal,
    Calendar, CheckCircle2, Clock, Filter,
    SortAsc, Trash2, Edit2, Hash, ChevronRight,
    LayoutGrid, Star, Inbox
} from "lucide-react";

// Shadcn UI Components
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Badge} from "@/components/ui/badge";
import {Checkbox} from "@/components/ui/checkbox";
import {ScrollArea} from "@/components/ui/scroll-area";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import {Separator} from "@/components/ui/separator";

export default function FocusFlowShadcnTheme() {
    return (
        <div className="flex h-screen w-full bg-background text-foreground font-sans">

            {/* --- SIDEBAR --- */}
            <aside className="w-72 border-r bg-card flex flex-col shadow-sm">
                <div className="p-6">
                    <div className="flex items-center gap-2.5 px-1 mb-8">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-md">
                            <CheckCircle2 className="w-5 h-5 text-primary-foreground"/>
                        </div>
                        <span className="font-extrabold text-xl tracking-tight italic">FocusFlow</span>
                    </div>

                    <nav className="space-y-7">
                        {/* 1. 스마트 필터 섹션 */}
                        <div className="space-y-1">
                            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider px-2 mb-2">Smart
                                Views</p>
                            <Button variant="secondary" className="w-full justify-between shadow-none">
                                <span className="flex items-center gap-2 font-semibold"><LayoutGrid
                                    className="w-4 h-4"/> 전체 할 일</span>
                                <Badge variant="outline" className="bg-background">24</Badge>
                            </Button>
                            <Button variant="ghost"
                                    className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
                                <Clock className="w-4 h-4"/> 오늘 마감
                            </Button>
                            <Button variant="ghost"
                                    className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
                                <Star className="w-4 h-4"/> 중요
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
                            <ScrollArea className="h-[220px] pr-3">
                                <div className="space-y-1">
                                    {['React 학습', '사이드 프로젝트', '운동/건강'].map((folder, i) => (
                                        <div key={i}
                                             className="group flex items-center justify-between px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-2 h-2 rounded-full bg-primary/60"/>
                                                <span className="font-medium">{folder}</span>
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
                                                    <DropdownMenuSeparator/>
                                                    <DropdownMenuItem
                                                        className="gap-2 text-destructive focus:text-destructive"><Trash2
                                                        className="w-3.5 h-3.5"/> 삭제</DropdownMenuItem>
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
                                {['#긴급', '#기획', '#공부'].map(tag => (
                                    <Badge key={tag} variant="outline"
                                           className="hover:bg-accent transition-colors cursor-pointer font-normal border-border">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        </section>
                    </nav>
                </div>
            </aside>

            {/* --- MAIN AREA --- */}
            <main className="flex-1 flex flex-col bg-background/50">

                {/* HEADER: Search & Global Actions */}
                <header className="bg-card border-b px-8 py-5 flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-8">
                        <div className="relative flex-1 group max-w-2xl">
                            <Search
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground group-focus-within:text-primary transition-colors"/>
                            <Input
                                placeholder="검색 (폴더, 테스크, 태그 통합 검색...)"
                                className="bg-muted/50 border-input pl-11 h-11 rounded-xl focus-visible:ring-ring transition-all"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:block">
                                <kbd
                                    className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                                    ⌘ K
                                </kbd>
                            </div>
                        </div>
                        <Button
                            className="h-11 px-6 rounded-xl font-bold gap-2 shadow-sm transition-transform active:scale-95">
                            <Plus className="w-5 h-5"/> 새 할 일 추가
                        </Button>
                    </div>

                    {/* FILTER & SORT BAR */}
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
                                <Button variant="ghost" size="sm"
                                        className="gap-2 text-muted-foreground font-medium hover:text-foreground">
                                    <SortAsc className="w-4 h-4"/> 최신 생성순 <ChevronRight
                                    className="w-3.5 h-3.5 rotate-90"/>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>최신 생성순</DropdownMenuItem>
                                <DropdownMenuItem>마감일 임박순</DropdownMenuItem>
                                <DropdownMenuItem>우선순위순</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                {/* TASK LIST AREA */}
                <ScrollArea className="flex-1">
                    <div className="max-w-4xl mx-auto p-8 space-y-4">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                오늘의 할 일 <Badge variant="secondary" className="font-bold">3</Badge>
                            </h2>
                        </div>

                        {/* Task Card Item */}
                        {[
                            {
                                title: "Shadcn UI 라이브러리 연동 및 테마 설정",
                                folder: "React 학습",
                                tag: "Setup",
                                priority: "High",
                                date: "오늘"
                            },
                            {
                                title: "폴더 생성/수정/삭제 비즈니스 로직 구현",
                                folder: "사이드 프로젝트",
                                tag: "Logic",
                                priority: "Medium",
                                date: "내일"
                            },
                            {
                                title: "통합 검색 엔진 유틸리티 함수 작성",
                                folder: "사이드 프로젝트",
                                tag: "Search",
                                priority: "Medium",
                                date: "10월 28일"
                            },
                        ].map((task, i) => (
                            <div key={i}
                                 className="group bg-card p-4 rounded-2xl border border-border flex items-center gap-4 hover:border-primary/50 hover:shadow-md transition-all duration-200">
                                <Checkbox id={`task-${i}`} className="w-5 h-5 rounded-md border-muted-foreground/30"/>

                                <div className="flex-1 space-y-1.5 min-w-0">
                                    <div className="flex items-center gap-3">
                                        <label htmlFor={`task-${i}`}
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
                        ))}
                    </div>
                </ScrollArea>
            </main>
        </div>
    );
}