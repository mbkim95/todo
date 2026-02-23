import type {TodoList} from "@/app/model/TodoList.tsx";
import {Priority} from "@/app/model/Priority.tsx";

export const dummyTodoList: TodoList = {
    overDue: [
        {
            id: 1,
            title: "병원 예약 전화하기",
            priority: Priority.P1,
            dueDate: "2026-02-21",
            createdAt: "2026-01-12",
            updatedAt: "2026-01-23"
        },
        {
            id: 2,
            title: "결제 카드 명세 확인",
            priority: Priority.P0,
            dueDate: "2026-02-22",
            createdAt: "2026-01-14",
            updatedAt: "2026-01-14"
        },
    ],
    today: [
        {
            id: 3,
            title: "운동 30분",
            priority: Priority.P2,
            dueDate: "2026-02-24",
            createdAt: "2026-02-01",
            updatedAt: "2026-02-03"
        },
        {
            id: 4,
            title: "물 1L 마시기",
            priority: Priority.P2,
            dueDate: "2026-02-24",
            createdAt: "2026-02-14",
            updatedAt: "2026-02-14"
        },
    ],
    later: [
        {
            id: 5,
            title: "책 20페이지 읽기",
            priority: Priority.P1,
            dueDate: null,
            createdAt: "2026-01-12",
            updatedAt: "2026-01-23"
        },
        {
            id: 2,
            title: "집 청소",
            priority: Priority.P2,
            dueDate: null,
            createdAt: "2026-01-15",
            updatedAt: "2026-01-18"
        },
    ],
}