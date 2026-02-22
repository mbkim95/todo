import {Button} from "@/components/ui/button.tsx";
import {Settings} from "lucide-react";

export function HeaderBar() {
    return (
        <header className="flex items-center justify-between">
            <div className="space-y-0.5">
                <h1 className="text-xl font-semibold leading-none">LinkTodo</h1>
                <p className="text-sm text-muted-foreground">
                    오늘 할 일을 빠르게 정리하세요
                </p>
            </div>

            <Button variant="ghost" size="icon" aria-label="설정">
                <Settings className="h-5 w-5"/>
            </Button>
        </header>
    );
}