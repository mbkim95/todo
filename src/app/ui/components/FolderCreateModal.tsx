import {Input} from "@/app/ui/components/ui/input.tsx";
import {useCreateModalForm} from "@/app/hooks/useCreateModalForm.ts";
import {CreateModalShell} from "@/app/ui/components/CreateModalShell.tsx";

export function FolderCreateModal(
    {
        onClose,
        onSubmit,
    }: {
        onClose: () => void;
        onSubmit: (title: string) => void;
    },
) {
    const {form, setForm, close, submit} = useCreateModalForm({
        initialValue: {title: ""},
        validate: (t) => t.title.trim().length > 0,
        onSubmit: (t) => onSubmit(t.title.trim()),
        onClose
    })

    return (
        <CreateModalShell
            title={"새 폴더 추가"}
            onClose={close}
            onSubmit={submit}
            submitDisabled={!form.title.trim()}
        >
            <Input
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                placeholder="폴더 이름을 입력하세요"
                autoFocus
            />
        </CreateModalShell>
    );
}