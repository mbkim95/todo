export const Priority = {
    P0: 0,
    P1: 1,
    P2: 2,
} as const;

export type Priority = (typeof Priority)[keyof typeof Priority];
export const PRIORITY_LABEL: Record<Priority, string> = {
    0: "P0",
    1: "P1",
    2: "P2",
} as const;