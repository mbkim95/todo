import {Header} from "@/app/components/Header.tsx";
import type {Task} from "@/app/model/Task.tsx";
import {TaskItem} from "@/app/components/TaskItem.tsx";
import {Badge} from "@/components/ui/badge.tsx";
import {ScrollArea} from "@/components/ui/scroll-area.tsx";

export function MainLayout() {
    return (
        <main className="flex-1 flex flex-col bg-background/50">

            {/* HEADER: Search & Global Actions */}
            <Header/>

            {/* TASK LIST AREA */}
            <ScrollArea className="flex-1">
                <div className="mx-auto p-8 space-y-4">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            오늘의 할 일 <Badge variant="secondary" className="font-bold">3</Badge>
                        </h2>
                    </div>

                    {/* TaskItem Card Item */}
                    {dummyTask.map((task) => (
                        <TaskItem task={task}/>
                    ))}
                </div>
            </ScrollArea>
        </main>
    );
}

const dummyTask: Task[] = [
    {
        id: 1,
        title: "Shadcn UI 라이브러리 연동 및 테마 설정",
        folder: "React 학습",
        tag: "Setup",
        priority: "High",
        date: "오늘"
    },
    {
        id: 2,
        title: "폴더 생성/수정/삭제 비즈니스 로직 구현",
        folder: "사이드 프로젝트",
        tag: "Logic",
        priority: "Medium",
        date: "내일"
    },
    {
        id: 3,
        title: "통합 검색 엔진 유틸리티 함수 작성",
        folder: "사이드 프로젝트",
        tag: "Search",
        priority: "Medium",
        date: "10월 28일"
    },
];