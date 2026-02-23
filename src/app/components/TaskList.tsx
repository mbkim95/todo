import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Checkbox} from "@/components/ui/checkbox";
import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {MoreHorizontal} from "lucide-react";
import {Priority, PRIORITY_LABEL} from "@/app/model/Priority";
import type {Priority as PriorityType} from "@/app/model/Priority";
import type {Todo} from "@/app/model/Todo.tsx";
import type {TodoList} from "@/app/model/TodoList.tsx";
import {formatDDay} from "@/app/util/Utils.ts";

function SectionHeader({title, count}: { title: string; count: number }) {
    return (
        <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <span className="text-xs text-muted-foreground">{count}</span>
        </div>
    );
}

function TaskRow({title, priority, due}: {
    title: string; priority: PriorityType; due: string | null;
}) {
    const dueDate = due && formatDDay(due)

    return (
        <div className="flex items-start gap-3 p-3">
            <Checkbox className="mt-1"/>

            <div className="min-w-0 flex-1 space-y-1">
                <p className="truncate text-sm font-medium">{title}</p>
                <div className="flex flex-wrap items-center gap-2">
                    <Badge
                        variant={
                            priority === Priority.P0
                                ? "destructive"
                                : priority === Priority.P1
                                    ? "default"
                                    : "secondary"
                        }
                    >
                        {PRIORITY_LABEL[priority]}
                    </Badge>
                    {dueDate && <Badge variant="outline">{dueDate}</Badge>}
                </div>
            </div>

            <Button variant="ghost" size="icon" aria-label="더보기">
                <MoreHorizontal className="h-5 w-5"/>
            </Button>
        </div>
    );
}

export function TaskList({list}: { list: TodoList }) {
    return (
        <section className="space-y-4">
            {/* Controls Bar (정적) */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Tabs defaultValue="all" className="w-full sm:w-auto">
                    <TabsList className="w-full sm:w-auto">
                        <TabsTrigger value="all" className="flex-1 sm:flex-none">
                            전체
                        </TabsTrigger>
                        <TabsTrigger value="today" className="flex-1 sm:flex-none">
                            오늘
                        </TabsTrigger>
                        <TabsTrigger value="overdue" className="flex-1 sm:flex-none">
                            지연
                        </TabsTrigger>
                        <TabsTrigger value="done" className="flex-1 sm:flex-none">
                            완료
                        </TabsTrigger>
                    </TabsList>
                </Tabs>

                {/* Select 대신 Button으로 자리만 */}
                <Button variant="outline" className="w-full justify-between sm:w-45">
                    기본 정렬
                    <span className="text-muted-foreground">▾</span>
                </Button>
            </div>

            {/* Sections */}
            <div className="space-y-6">
                {/* Overdue */}
                <div className="space-y-2">
                    <SectionHeader title="지연" count={list.overDue.length}/>
                    <div className="overflow-hidden rounded-md border border-border divide-y divide-border">
                        {list.overDue.map((todo: Todo) => (
                            <TaskRow title={todo.title} priority={todo.priority} due={todo.dueDate}/>
                        ))}
                    </div>
                </div>

                {/* Today */}
                <div className="space-y-2">
                    <SectionHeader title="오늘" count={list.today.length}/>
                    <div className="overflow-hidden rounded-md border border-border divide-y divide-border">
                        {list.today.map((todo: Todo) => (
                            <TaskRow title={todo.title} priority={todo.priority} due={todo.dueDate}/>
                        ))}
                        {/*<TaskRow title="운동 30분" priority={Priority.P2} due="Today"/>*/}
                        {/*<TaskRow title="레이아웃 잡기 연습" priority={Priority.P1} due="Today"/>*/}
                        {/*<TaskRow title="물 1L 마시기" priority={Priority.P2} due="Today"/>*/}
                    </div>
                </div>

                {/* Later */}
                <div className="space-y-2">
                    <SectionHeader title="나중에" count={list.later.length}/>
                    <div className="overflow-hidden rounded-md border border-border divide-y divide-border">
                        {list.later.map((todo) => (
                            <TaskRow title={todo.title} priority={todo.priority} due={null}/>
                        ))}
                        {/*<TaskRow title="책 20페이지 읽기" priority={Priority.P2} due={null}/>*/}
                        {/*<TaskRow title="집 청소" priority={Priority.P1} due={null}/>*/}
                    </div>
                </div>
            </div>
        </section>
    );
}
