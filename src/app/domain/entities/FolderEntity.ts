export interface FolderEntity {
    id: string,
    title: string,
    taskIds: string[],
    canRemove: boolean,
}