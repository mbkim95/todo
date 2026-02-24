export interface Task {
    id: number,
    title: string,
    priority: string,
    folder: string, // TODO: ID로 변경 필요
    tag: string // TODO: ID로 변경 필요
    date: string
}