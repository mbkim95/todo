import {useState} from "react";
import type {Task} from "@/app/ui/models/Task.ts";
import type {Folder} from "@/app/ui/models/Folder.ts";
import type {Tag} from "@/app/ui/models/Tag.ts";
import {Priority} from "@/app/domain/entities/Priority.ts";
import {Input} from "@/app/ui/components/ui/input.tsx";
import {Button} from "@/app/ui/components/ui/button.tsx";
import {Checkbox} from "@/app/ui/components/ui/checkbox.tsx";

export interface AddTaskInput {
    title: string;
    folderId?: string;
    tagIds?: string[];
    priority?: Task["priority"];
    date: string;
}

function todayDate(): string {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
    return local.toISOString().slice(0, 10);
}

export function TaskCreateModal(
    {
        open,
        folders,
        tags,
        onClose,
        onSubmit,
    }: {
        open: boolean;
        folders: Folder[];
        tags: Tag[];
        onClose: () => void;
        onSubmit: (input: AddTaskInput) => void;
    },
) {
    const [title, setTitle] = useState("");
    const [folderId, setFolderId] = useState("");
    const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
    const [priority, setPriority] = useState<Task["priority"]>(Priority.Medium);
    const [date, setDate] = useState(todayDate());

    const resetForm = () => {
        setTitle("");
        setFolderId("");
        setSelectedTagIds([]);
        setPriority(Priority.Medium);
        setDate(todayDate());
    };

    const close = () => {
        resetForm();
        onClose();
    };

    const toggleTag = (tagId: string) => {
        setSelectedTagIds((prev) =>
            prev.includes(tagId)
                ? prev.filter((id) => id !== tagId)
                : [...prev, tagId],
        );
    };

    const handleSubmit = () => {
        const trimmedTitle = title.trim();
        if (!trimmedTitle) return;

        onSubmit({
            title: trimmedTitle,
            folderId: folderId || undefined,
            tagIds: selectedTagIds,
            priority,
            date,
        });
        close();
    };

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] px-4 py-8 flex items-start justify-center"
            onClick={close}
        >
            <div
                className="w-full max-w-2xl bg-card border rounded-2xl shadow-xl p-5 space-y-4"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center">
                    <p className="text-base font-bold">새 할 일 추가</p>
                </div>

                <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="할 일 제목을 입력하세요"
                    autoFocus
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <select
                        className="h-9 rounded-md border bg-transparent px-3 text-sm"
                        value={folderId}
                        onChange={(e) => setFolderId(e.target.value)}
                    >
                        <option value="">폴더 선택(선택)</option>
                        {folders.map((folder) => (
                            <option key={folder.id} value={folder.id}>{folder.title}</option>
                        ))}
                    </select>

                    <select
                        className="h-9 rounded-md border bg-transparent px-3 text-sm"
                        value={String(priority)}
                        onChange={(e) => setPriority(Number(e.target.value) as Task["priority"])}
                    >
                        <option value={String(Priority.High)}>High</option>
                        <option value={String(Priority.Medium)}>Medium</option>
                        <option value={String(Priority.Low)}>Low</option>
                    </select>

                    <Input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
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
                                <Checkbox
                                    checked={selectedTagIds.includes(tag.id)}
                                    onCheckedChange={() => toggleTag(tag.id)}
                                />
                                <span>#{tag.title}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={close}>
                        취소
                    </Button>
                    <Button onClick={handleSubmit} disabled={!title.trim()}>
                        생성
                    </Button>
                </div>
            </div>
        </div>
    );
}
