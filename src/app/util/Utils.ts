export function formatDDay(dueDate: string): string {
    const diff = diffDays(dueDate);

    if (diff === 0) return "Today";
    if (diff > 0) return `D-${diff}`;
    return `D+${Math.abs(diff)}`;
}

const MS_PER_DAY = 86400000;

function diffDays(dueDate: string): number {
    const today = new Date();
    const [y, m, d] = dueDate.split("-").map(Number);

    const due = new Date(y, m - 1, d);

    const startOfToday = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    return Math.round(
        (due.getTime() - startOfToday.getTime()) / MS_PER_DAY
    );
}