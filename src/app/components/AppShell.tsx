import type {ReactNode} from "react";

export function AppShell({children}: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-background">
            <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">{children}</div>
        </div>
    )
}
