import type {Folder} from "../features/ui/models/Folder";
import type {Tag} from "../features/ui/models/Tag";
import type {Priority as PriorityType} from "../features/domain/entities/Priority";
import {Priority} from "../features/domain/entities/Priority";
import {Input} from "./ui/input";
import {useCreateModalForm} from "../features/hooks/useCreateModalForm";
import {CreateModalShell} from "./CreateModalShell";
import type {CreateTaskInput} from "../features/hooks/useTaskManager";

function todayDate(): string {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
    return local.toISOString().slice(0, 10);
}

const toPriority = (value: string): PriorityType => {
    const n = Number(value);
    if (n === Priority.High || n === Priority.Medium || n === Priority.Low) return n;
    return Priority.Medium;
}

function getInitialFolderId(folders: Folder[]): string {
    return folders[0]?.id ?? "";
}

export function TaskCreateModal(
    {
        options,
        onClose,
        onSubmit,
    }: {
        options: {
            folders: Folder[];
            tags: Tag[];
        };
        onClose: () => void;
        onSubmit: (input: CreateTaskInput) => void;
    },
) {
    const {folders, tags} = options;

    const {form, setForm, close, submit} = useCreateModalForm({
        initialValue: {
            title: "",
            priority: Priority.Medium as PriorityType,
            folderId: getInitialFolderId(folders),
            tagIds: [],
            dueDate: todayDate()
        },
        validate: (t) => t.title.trim().length > 0 && Boolean(t.folderId),
        onSubmit: (t) => onSubmit({
            title: t.title.trim(),
            folderId: t.folderId,
            tagIds: t.tagIds,
            priority: t.priority,
            dueDate: t.dueDate
        }),
        onClose
    })

    return (
        <CreateModalShell
            title={"새 할 일 추가"}
            onClose={close}
            onSubmit={submit}
            submitDisabled={!form.title.trim()}
        >
            <Input
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="할 일 제목을 입력하세요"
                autoFocus
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <select
                    className="h-9 rounded-md border bg-transparent px-3 text-sm"
                    value={form.folderId}
                    onChange={(e) => setForm({...form, folderId: e.target.value})}
                >
                    {folders.map((folder) => (
                        <option key={folder.id} value={folder.id}>{folder.title}</option>
                    ))}
                </select>

                <select
                    className="h-9 rounded-md border bg-transparent px-3 text-sm"
                    value={String(form.priority)}
                    onChange={(e) => setForm({...form, priority: toPriority(e.target.value)})}
                >
                    <option value={String(Priority.High)}>High</option>
                    <option value={String(Priority.Medium)}>Medium</option>
                    <option value={String(Priority.Low)}>Low</option>
                </select>

                <Input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) => setForm({...form, dueDate: e.target.value})}
                />
            </div>

            <div className="space-y-2">
                <p className="text-sm font-semibold">태그 선택(다중)</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-40 overflow-auto rounded-md border p-2">
                    {tags.length === 0 && (
                        <p className="text-xs text-muted-foreground">사용 가능한 태그가 없습니다.</p>
                    )}
                    {tags.map((tag) => (
                        <label
                            key={tag.id}
                            className="flex items-center gap-2 text-sm rounded-md px-2 py-1 hover:bg-accent cursor-pointer"
                        >
                            {/*<Checkbox*/}
                            {/*    checked={selectedTagIds.includes(tag.id)}*/}
                            {/*    onCheckedChange={() => toggleTag(tag.id)}*/}
                            {/*/>*/}
                            <span>#{tag.title}</span>
                        </label>
                    ))}
                </div>
            </div>
        </CreateModalShell>
    );
}
