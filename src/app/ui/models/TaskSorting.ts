import type {Task} from "@/app/ui/models/Task.ts";

export const TASK_SORTING = {
    LATEST_CREATED: 'latestCreated',
    NEAREST_DEADLINE: 'nearestDeadline',
    HIGHEST_PRIORITY: 'highestPriority',
} as const;

export type TaskSorting = typeof TASK_SORTING[keyof typeof TASK_SORTING];

export const TASK_SORTING_LABEL: Record<TaskSorting, string> = {
    latestCreated: '최신 생성순',
    nearestDeadline: '마감 임박순',
    highestPriority: '우선 순위순',
}

export function sortTasks(tasks: Task[], sorting: TaskSorting): Task[] {
    const sorted = [...tasks];

    switch (sorting) {
        case TASK_SORTING.LATEST_CREATED:
            return sorted.sort((a, b) =>
                compareByCompletion(a, b)
                || compareByCreatedAtDesc(a, b)
                || compareByPriorityDesc(a, b)
                || compareById(a, b)
            );

        case TASK_SORTING.NEAREST_DEADLINE:
            return sorted.sort((a, b) =>
                compareByCompletion(a, b)
                || compareByDueDateAsc(a, b)
                || compareByPriorityDesc(a, b)
                || compareByCreatedAtDesc(a, b)
                || compareById(a, b)
            );

        case TASK_SORTING.HIGHEST_PRIORITY:
            return sorted.sort((a, b) =>
                compareByCompletion(a, b)
                || compareByPriorityDesc(a, b)
                || compareByDueDateAsc(a, b)
                || compareByCreatedAtDesc(a, b)
                || compareById(a, b)
            );

        default:
            return sorted;
    }
}

const compareByCompletion = (a: Task, b: Task): number => {
    if (a.isDone === b.isDone) return 0;
    return Number(a.isDone) - Number(b.isDone);
};

const compareByPriorityDesc = (a: Task, b: Task): number => b.priority - a.priority;

const compareByCreatedAtDesc = (a: Task, b: Task): number =>
    (toTime(b.createdAt) ?? 0) - (toTime(a.createdAt) ?? 0);

const compareByDueDateAsc = (a: Task, b: Task): number => {
    const ad = toTime(a.dueDate);
    const bd = toTime(b.dueDate);

    if (ad == null && bd == null) return 0;
    if (ad == null) return 1;
    if (bd == null) return -1;
    return ad - bd;
};

const compareById = (a: Task, b: Task): number => a.id.localeCompare(b.id);

const toTime = (d: string | number | Date | null | undefined): number | null => {
    if (d == null) return null;
    const t = d instanceof Date ? d.getTime() : new Date(d).getTime();
    return Number.isNaN(t) ? null : t;
};
