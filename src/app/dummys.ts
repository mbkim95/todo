import {Priority} from "@/app/domain/entities/Priority.ts";
import type {TaskEntity} from "@/app/domain/entities/TaskEntity.ts";
import type {TagEntity} from "@/app/domain/entities/TagEntity.ts";
import type {FolderEntity} from "@/app/domain/entities/FolderEntity.ts";

export const dummyTasks: TaskEntity[] = [
    {
        id: "task1",
        title: "Shadcn UI 라이브러리 연동 및 테마 설정",
        isDone: false,
        folderId: "folder1",
        tagIds: ["tag1"],
        priority: Priority.High,
        date: "오늘",
        isBookmarked: false,
    },
    {
        id: "task2",
        title: "폴더 생성/수정/삭제 비즈니스 로직 구현",
        isDone: false,
        folderId: "folder2",
        tagIds: ["tag2"],
        priority: Priority.Medium,
        date: "내일",
        isBookmarked: false,
    },
    {
        id: "task3",
        title: "통합 검색 엔진 유틸리티 함수 작성",
        isDone: false,
        folderId: "folder2",
        tagIds: ["tag3"],
        priority: Priority.Low,
        date: "10월 28일",
        isBookmarked: false,
    },
];

export const dummyTags: TagEntity[] = [
    {
        id: "tag1",
        title: "Setup",
    },
    {
        id: "tag2",
        title: "Setup",
    },
    {
        id: "tag3",
        title: "Search",
    },
]

export const dummyFolders: FolderEntity[] = [
    {
        id: "folder1",
        title: "React 학습",
        taskIds: ["task1"],
    },
    {
        id: "folder2",
        title: "사이드 프로젝트",
        taskIds: ["task2"],
    },
]