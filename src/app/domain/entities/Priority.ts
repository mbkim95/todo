export const Priority = {
    High: 0,
    Medium: 1,
    Low: 2,
} as const;

export type Priority = (typeof Priority)[keyof typeof Priority];
export const PRIORITY_LABEL: Record<Priority, string> = {
    0: "High",
    1: "Medium",
    2: "Low",
} as const;