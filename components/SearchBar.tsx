import {Search} from "lucide-react";
import {Input} from "./ui/input";

export function SearchBar({query, onQueryChanged}: { query: string, onQueryChanged: (query: string) => void }) {
    return (
        <div className="relative flex-1 group">
            <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground group-focus-within:text-primary transition-colors"/>
            <Input
                value={query}
                onChange={(event) => onQueryChanged(event.target.value)}
                placeholder="할 일 검색"
                className="bg-muted/50 border-input pl-11 h-11 rounded-xl focus-visible:ring-ring transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:block">
                <kbd
                    className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                    ⌘ K
                </kbd>
            </div>
        </div>
    );
}