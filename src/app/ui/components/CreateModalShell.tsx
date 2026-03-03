import {type ReactNode} from "react";
import {Button} from "@/app/ui/components/ui/button.tsx";

export interface CreateModalShellProps {
    title: string;
    onClose: () => void;
    onSubmit: () => void;
    submitDisabled: boolean;
    children: ReactNode;
}

export function CreateModalShell(
    {
        title,
        onClose,
        onSubmit,
        submitDisabled,
        children,
    }: CreateModalShellProps) {
    return (
        <div
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] px-4 py-8 flex items-start justify-center"
            onClick={onClose}
        >
            <div
                className="w-full max-w-2xl bg-card border rounded-2xl shadow-xl p-5 space-y-4"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center">
                    <p className="text-base font-bold">{title}</p>
                </div>

                {children}

                <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={onClose}>
                        취소
                    </Button>
                    <Button onClick={onSubmit} disabled={submitDisabled}>
                        생성
                    </Button>
                </div>
            </div>
        </div>
    );
}